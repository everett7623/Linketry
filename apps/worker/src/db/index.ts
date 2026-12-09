import type { ApiToken, ApiTokenScope, AuditLog, Backup, Domain, Link, RedirectRule, Tag, ImportJob, Setting, Visit } from '@linketry/shared';
import type { Env } from '../types';
import { createAnalyticsRange } from '../analytics/timeRange';
import { AUDIT_ORDER_BY, linkOrderBy } from './listingPolicy';

export interface ApiTokenRecord {
  id: string;
  name: string;
  token_hash: string;
  scopes: string;
  last_used_at?: string | null;
  created_at: string;
  revoked_at?: string | null;
}

export async function getLinkBySlug(env: Env, slug: string): Promise<Link | null> {
  const result = await env.DB.prepare('SELECT * FROM links WHERE slug = ? LIMIT 1')
    .bind(slug)
    .first<Link>();
  return result ?? null;
}

export async function getLinkByDomainAndSlug(env: Env, domain: string, slug: string): Promise<Link | null> {
  const result = await env.DB.prepare('SELECT * FROM links WHERE domain = ? AND slug = ? LIMIT 1')
    .bind(domain, slug)
    .first<Link>();
  return result ?? null;
}

export async function getDomainlessLinkBySlug(env: Env, slug: string): Promise<Link | null> {
  const result = await env.DB.prepare("SELECT * FROM links WHERE (domain IS NULL OR domain = '') AND slug = ? LIMIT 1")
    .bind(slug)
    .first<Link>();
  return result ?? null;
}

export async function getExistingSlugs(env: Env, slugs: string[]): Promise<Set<string>> {
  const uniqueSlugs = [...new Set(slugs)].filter(Boolean);
  const existing = new Set<string>();

  for (let i = 0; i < uniqueSlugs.length; i += 100) {
    const chunk = uniqueSlugs.slice(i, i + 100);
    if (chunk.length === 0) continue;

    const placeholders = chunk.map(() => '?').join(', ');
    const result = await env.DB.prepare(`SELECT slug FROM links WHERE slug IN (${placeholders})`)
      .bind(...chunk)
      .all<{ slug: string }>();

    for (const row of result.results ?? []) {
      existing.add(row.slug);
    }
  }

  return existing;
}

export async function getLinkById(env: Env, id: string): Promise<Link | null> {
  const result = await env.DB.prepare('SELECT * FROM links WHERE id = ? LIMIT 1')
    .bind(id)
    .first<Link>();
  return result ?? null;
}

export async function getLinksByIds(env: Env, ids: string[]): Promise<Link[]> {
  const uniqueIds = [...new Set(ids)].filter(Boolean);
  const links: Link[] = [];

  for (let i = 0; i < uniqueIds.length; i += 100) {
    const chunk = uniqueIds.slice(i, i + 100);
    if (chunk.length === 0) continue;

    const placeholders = chunk.map(() => '?').join(', ');
    const result = await env.DB.prepare(`SELECT * FROM links WHERE id IN (${placeholders})`)
      .bind(...chunk)
      .all<Link>();

    links.push(...(result.results ?? []));
  }

  return links;
}

export async function getDuplicateDestinationCandidates(
  env: Env,
  originPrefix: string,
  exactUrl: string,
  excludeId?: string,
  limit = 501
): Promise<Link[]> {
  const excludeClause = excludeId ? 'AND id != ?' : '';
  const params: unknown[] = [
    `${originPrefix}/%`,
    `${originPrefix}?%`,
    `${originPrefix}#%`,
    originPrefix,
    exactUrl,
  ];
  if (excludeId) params.push(excludeId);
  params.push(limit);
  const rows = await env.DB.prepare(
    `SELECT * FROM links
     WHERE (
       TRIM(long_url) LIKE ? COLLATE NOCASE OR
       TRIM(long_url) LIKE ? COLLATE NOCASE OR
       TRIM(long_url) LIKE ? COLLATE NOCASE OR
       TRIM(long_url) = ? COLLATE NOCASE
     ) ${excludeClause}
     ORDER BY CASE WHEN LOWER(TRIM(long_url)) = LOWER(?) THEN 0 ELSE 1 END, created_at DESC
     LIMIT ?`
  )
    .bind(...params)
    .all<Link>();
  return rows.results ?? [];
}

export async function getLinkDomainMigrationPreview(
  env: Env,
  sourceDomain: string,
  sampleSize = 20
): Promise<{ total: number; items: Link[] }> {
  const count = await env.DB.prepare('SELECT COUNT(*) AS count FROM links WHERE domain = ?')
    .bind(sourceDomain)
    .first<{ count: number }>();
  const rows = await env.DB.prepare(
    'SELECT * FROM links WHERE domain = ? ORDER BY created_at ASC LIMIT ?'
  )
    .bind(sourceDomain, sampleSize)
    .all<Link>();

  return { total: count?.count ?? 0, items: rows.results ?? [] };
}

export async function getLinkSlugsByDomain(env: Env, domain: string): Promise<string[]> {
  const rows = await env.DB.prepare('SELECT slug FROM links WHERE domain = ? ORDER BY created_at ASC')
    .bind(domain)
    .all<{ slug: string }>();
  return (rows.results ?? []).map((row) => row.slug);
}

export async function migrateLinkDomain(
  env: Env,
  sourceDomain: string,
  targetDomain: string,
  updatedAt: string
): Promise<number> {
  const result = await env.DB.prepare(
    `UPDATE links
     SET domain = ?, short_url = 'https://' || ? || '/' || slug, updated_at = ?
     WHERE domain = ?`
  )
    .bind(targetDomain, targetDomain, updatedAt, sourceDomain)
    .run();
  return result.meta.changes ?? 0;
}

export interface ListLinksOptions {
  keyword?: string;
  tag?: string;
  status?: string;
  source?: string;
  domain?: string;
  createdFrom?: string;
  createdTo?: string;
  hasPassword?: string;
  warning?: string;
  limits?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
}

export async function listLinks(
  env: Env,
  options: ListLinksOptions = {}
): Promise<{ items: Link[]; total: number }> {
  const {
    keyword,
    tag,
    status,
    source,
    domain,
    createdFrom,
    createdTo,
    hasPassword,
    warning,
    limits,
    sort = 'created_at_desc',
    page = 1,
    pageSize = 20,
  } = options;

  const conditions: string[] = ['1=1'];
  const params: unknown[] = [];

  if (keyword) {
    conditions.push('(slug LIKE ? OR long_url LIKE ? OR title LIKE ? OR tags LIKE ?)');
    const kw = `%${keyword}%`;
    params.push(kw, kw, kw, kw);
  }

  if (tag) {
    conditions.push('tags LIKE ?');
    params.push(`%"${tag}"%`);
  }

  if (status === 'expired') {
    conditions.push('archived = 0 AND (status = ? OR (expires_at IS NOT NULL AND expires_at < ?) OR (max_clicks IS NOT NULL AND clicks >= max_clicks))');
    params.push(status, new Date().toISOString());
  } else if (status === 'active') {
    conditions.push('status = ? AND archived = 0 AND (expires_at IS NULL OR expires_at >= ?) AND (max_clicks IS NULL OR clicks < max_clicks)');
    params.push(status, new Date().toISOString());
  } else if (status) {
    conditions.push('status = ?');
    params.push(status);
  } else {
    conditions.push('archived = 0');
  }

  if (source) {
    conditions.push('source = ?');
    params.push(source);
  }

  if (domain) {
    conditions.push('domain = ?');
    params.push(domain);
  }

  if (createdFrom) {
    conditions.push('created_at >= ?');
    params.push(createdFrom);
  }

  if (createdTo) {
    conditions.push('created_at <= ?');
    params.push(createdTo);
  }

  if (hasPassword === 'yes') {
    conditions.push("password_hash IS NOT NULL AND password_hash != ''");
  } else if (hasPassword === 'no') {
    conditions.push("(password_hash IS NULL OR password_hash = '')");
  }

  if (warning === 'yes') {
    conditions.push('warning_enabled = 1');
  } else if (warning === 'no') {
    conditions.push('warning_enabled = 0');
  }

  if (limits === 'yes') {
    conditions.push('(expires_at IS NOT NULL OR max_clicks IS NOT NULL)');
  } else if (limits === 'no') {
    conditions.push('expires_at IS NULL AND max_clicks IS NULL');
  }

  const where = conditions.join(' AND ');

  const orderBy = linkOrderBy(sort);

  const offset = (page - 1) * pageSize;

  const countResult = await env.DB.prepare(`SELECT COUNT(*) as count FROM links WHERE ${where}`)
    .bind(...params)
    .first<{ count: number }>();

  const total = countResult?.count ?? 0;

  const rows = await env.DB.prepare(
    `SELECT * FROM links WHERE ${where} ORDER BY ${orderBy} LIMIT ? OFFSET ?`
  )
    .bind(...params, pageSize, offset)
    .all<Link>();

  return { items: rows.results ?? [], total };
}

function prepareCreateLink(env: Env, link: Link): D1PreparedStatement {
  return env.DB.prepare(
    `INSERT INTO links (id, slug, domain, long_url, short_url, title, description, tags, status, redirect_type, clicks, source, source_id, created_at, updated_at, last_clicked_at, expires_at, max_clicks, password_hash, warning_enabled, fallback_url, archived)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      link.id,
      link.slug,
      link.domain ?? null,
      link.long_url,
      link.short_url ?? null,
      link.title ?? null,
      link.description ?? null,
      link.tags ?? null,
      link.status,
      link.redirect_type,
      link.clicks,
      link.source ?? null,
      link.source_id ?? null,
      link.created_at,
      link.updated_at,
      link.last_clicked_at ?? null,
      link.expires_at ?? null,
      link.max_clicks ?? null,
      link.password_hash ?? null,
      link.warning_enabled,
      link.fallback_url ?? null,
      link.archived
    );
}

export async function createLink(env: Env, link: Link): Promise<void> {
  await prepareCreateLink(env, link).run();
}

export async function createLinksBatch(env: Env, links: Link[]): Promise<void> {
  if (links.length === 0) return;
  await env.DB.batch(links.map((link) => prepareCreateLink(env, link)));
}

export async function updateLink(
  env: Env,
  id: string,
  fields: Partial<Link>
): Promise<void> {
  const allowedFields = [
    'slug', 'domain', 'long_url', 'short_url', 'title', 'description',
    'tags', 'status', 'redirect_type', 'clicks', 'source', 'source_id',
    'updated_at', 'last_clicked_at', 'expires_at', 'max_clicks', 'password_hash',
    'warning_enabled', 'fallback_url', 'archived',
  ] as const;

  const setClauses: string[] = [];
  const params: unknown[] = [];

  for (const field of allowedFields) {
    if (field in fields) {
      setClauses.push(`${field} = ?`);
      params.push((fields as Record<string, unknown>)[field] ?? null);
    }
  }

  if (setClauses.length === 0) return;

  params.push(id);
  await env.DB.prepare(`UPDATE links SET ${setClauses.join(', ')} WHERE id = ?`)
    .bind(...params)
    .run();
}

export async function deleteLink(env: Env, id: string): Promise<void> {
  await env.DB.prepare('DELETE FROM links WHERE id = ?').bind(id).run();
}

export async function incrementClicks(
  env: Env,
  id: string,
  lastClickedAt: string
): Promise<void> {
  await env.DB.prepare(
    'UPDATE links SET clicks = clicks + 1, last_clicked_at = ? WHERE id = ?'
  )
    .bind(lastClickedAt, id)
    .run();
}

export async function insertVisit(
  env: Env,
  visit: {
    id: string;
    link_id?: string;
    slug: string;
    domain?: string;
    referer?: string;
    country?: string;
    user_agent?: string;
    browser?: string;
    os?: string;
    device_type?: string;
    ip_hash?: string;
    is_bot: number;
    created_at: string;
  }
): Promise<void> {
  await env.DB.prepare(
    `INSERT INTO visits (id, link_id, slug, domain, referer, country, user_agent, browser, os, device_type, ip_hash, is_bot, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      visit.id,
      visit.link_id ?? null,
      visit.slug,
      visit.domain ?? null,
      visit.referer ?? null,
      visit.country ?? null,
      visit.user_agent ?? null,
      visit.browser ?? null,
      visit.os ?? null,
      visit.device_type ?? null,
      visit.ip_hash ?? null,
      visit.is_bot,
      visit.created_at
    )
    .run();
}

/**
 * Reports whether this visitor hash was already seen for the link on the given UTC day.
 * Used to keep `daily_stats.unique_clicks` distinct from `clicks` instead of a duplicate
 * of it. Returns false when no hash is available, so an unidentifiable visitor counts once.
 */
export async function hasVisitedLinkOnDate(
  env: Env,
  linkId: string,
  ipHash: string | undefined,
  date: string
): Promise<boolean> {
  if (!ipHash) return false;

  const dayStart = `${date}T00:00:00.000Z`;
  const dayEnd = new Date(Date.parse(dayStart) + 86_400_000).toISOString();
  const existing = await env.DB.prepare(
    `SELECT 1 AS seen FROM visits
     WHERE link_id = ? AND ip_hash = ? AND created_at >= ? AND created_at < ?
     LIMIT 1`
  )
    .bind(linkId, ipHash, dayStart, dayEnd)
    .first<{ seen: number }>();

  return !!existing;
}

export async function upsertDailyStats(
  env: Env,
  link: Pick<Link, 'id' | 'slug'>,
  date: string,
  country: string | undefined,
  referer: string | undefined,
  updatedAt: string,
  isRepeatVisitor = false
): Promise<void> {
  const dailyStatsId = `daily:${link.id}:${date}`;

  await env.DB.batch([
    env.DB.prepare(
      `INSERT OR IGNORE INTO daily_stats
         (id, link_id, slug, date, clicks, unique_clicks, top_country, top_referer, created_at, updated_at)
       VALUES (?, ?, ?, ?, 0, 0, ?, ?, ?, ?)`
    ).bind(
      dailyStatsId,
      link.id,
      link.slug,
      date,
      country ?? null,
      referer ?? null,
      updatedAt,
      updatedAt
    ),
    env.DB.prepare(
      `UPDATE daily_stats
       SET clicks = clicks + 1,
           unique_clicks = unique_clicks + ?,
           slug = ?,
           top_country = COALESCE(?, top_country),
           top_referer = COALESCE(?, top_referer),
           updated_at = ?
       WHERE id = ?`
    ).bind(
      isRepeatVisitor ? 0 : 1,
      link.slug,
      country ?? null,
      referer ?? null,
      updatedAt,
      dailyStatsId
    ),
  ]);
}

export async function getOverviewStats(env: Env, timezoneOffsetMinutes = 0): Promise<{
  totalLinks: number;
  totalClicks: number;
  todayClicks: number;
  recentLinks: Link[];
  topLinks: Link[];
}> {
  const today = createAnalyticsRange(1, timezoneOffsetMinutes);

  const [totalLinksResult, totalClicksResult, todayClicksResult, recentLinksResult, topLinksResult] =
    await Promise.all([
      env.DB.prepare("SELECT COUNT(*) as count FROM links WHERE archived = 0").first<{ count: number }>(),
      env.DB.prepare("SELECT SUM(clicks) as total FROM links WHERE archived = 0").first<{ total: number }>(),
      env.DB.prepare(
        'SELECT COUNT(*) as count FROM visits WHERE created_at >= ? AND created_at < ?'
      )
        .bind(today.start, today.end)
        .first<{ count: number }>(),
      env.DB.prepare("SELECT * FROM links WHERE archived = 0 ORDER BY created_at DESC LIMIT 5").all<Link>(),
      env.DB.prepare("SELECT * FROM links WHERE archived = 0 ORDER BY clicks DESC LIMIT 5").all<Link>(),
    ]);

  return {
    totalLinks: totalLinksResult?.count ?? 0,
    totalClicks: totalClicksResult?.total ?? 0,
    todayClicks: todayClicksResult?.count ?? 0,
    recentLinks: recentLinksResult.results ?? [],
    topLinks: topLinksResult.results ?? [],
  };
}

export async function getAllLinks(env: Env): Promise<Link[]> {
  const result = await env.DB.prepare('SELECT * FROM links ORDER BY created_at DESC').all<Link>();
  return result.results ?? [];
}

/** Cursor position for keyset pagination: the last row already returned. */
export interface RowCursor {
  createdAt: string;
  id: string;
}

/**
 * Keyset page of links ordered `created_at DESC, id DESC`. Used by streaming
 * exports so a large instance never loads the whole table into Worker memory.
 */
export async function getLinksPage(
  env: Env,
  after: RowCursor | null,
  limit: number
): Promise<Link[]> {
  const stmt = after
    ? env.DB.prepare(
        `SELECT * FROM links
         WHERE created_at < ? OR (created_at = ? AND id < ?)
         ORDER BY created_at DESC, id DESC LIMIT ?`
      ).bind(after.createdAt, after.createdAt, after.id, limit)
    : env.DB.prepare('SELECT * FROM links ORDER BY created_at DESC, id DESC LIMIT ?').bind(limit);
  const result = await stmt.all<Link>();
  return result.results ?? [];
}

/** Keyset page of visits ordered `created_at DESC, id DESC`. */
export async function getVisitsPage(
  env: Env,
  after: RowCursor | null,
  limit: number
): Promise<Visit[]> {
  const stmt = after
    ? env.DB.prepare(
        `SELECT * FROM visits
         WHERE created_at < ? OR (created_at = ? AND id < ?)
         ORDER BY created_at DESC, id DESC LIMIT ?`
      ).bind(after.createdAt, after.createdAt, after.id, limit)
    : env.DB.prepare('SELECT * FROM visits ORDER BY created_at DESC, id DESC LIMIT ?').bind(limit);
  const result = await stmt.all<Visit>();
  return result.results ?? [];
}

export async function getAllTags(env: Env): Promise<Tag[]> {
  const result = await env.DB.prepare('SELECT * FROM tags ORDER BY name ASC').all<Tag>();
  return result.results ?? [];
}

export async function getAllRedirectRules(env: Env): Promise<RedirectRule[]> {
  const result = await env.DB.prepare(
    'SELECT * FROM redirect_rules ORDER BY link_id ASC, priority ASC, created_at ASC'
  ).all<RedirectRule>();
  return result.results ?? [];
}

export async function getAllLinkTagNames(env: Env): Promise<string[]> {
  const result = await env.DB.prepare("SELECT tags FROM links WHERE tags IS NOT NULL AND tags != ''").all<{ tags: string }>();
  const tags = new Set<string>();

  for (const row of result.results ?? []) {
    try {
      const parsed = JSON.parse(row.tags) as unknown;
      if (Array.isArray(parsed)) {
        for (const tag of parsed) {
          const name = String(tag).trim();
          if (name) tags.add(name);
        }
      }
    } catch {
      // Ignore malformed historical tag payloads.
    }
  }

  return [...tags].sort((a, b) => a.localeCompare(b));
}

export async function getTagById(env: Env, id: string): Promise<Tag | null> {
  const result = await env.DB.prepare('SELECT * FROM tags WHERE id = ? LIMIT 1').bind(id).first<Tag>();
  return result ?? null;
}

export async function getTagByName(env: Env, name: string): Promise<Tag | null> {
  const result = await env.DB.prepare('SELECT * FROM tags WHERE name = ? LIMIT 1').bind(name).first<Tag>();
  return result ?? null;
}

export async function createTag(env: Env, tag: Tag): Promise<void> {
  await env.DB.prepare(
    'INSERT INTO tags (id, name, color, description, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
  )
    .bind(tag.id, tag.name, tag.color ?? null, tag.description ?? null, tag.created_at, tag.updated_at)
    .run();
}

export async function updateTag(env: Env, id: string, fields: Pick<Tag, 'name' | 'color' | 'description' | 'updated_at'>): Promise<void> {
  await env.DB.prepare(
    'UPDATE tags SET name = ?, color = ?, description = ?, updated_at = ? WHERE id = ?'
  )
    .bind(fields.name, fields.color ?? null, fields.description ?? null, fields.updated_at, id)
    .run();
}

export async function renameTagInLinks(env: Env, oldName: string, newName: string, updatedAt: string): Promise<void> {
  if (oldName === newName) return;

  const result = await env.DB.prepare('SELECT id, tags FROM links WHERE tags LIKE ?')
    .bind(`%"${oldName}"%`)
    .all<{ id: string; tags: string }>();

  const updates: { id: string; tags: string | null }[] = [];

  for (const row of result.results ?? []) {
    try {
      const parsed = JSON.parse(row.tags) as unknown;
      if (!Array.isArray(parsed)) continue;

      let changed = false;
      const nextTags: string[] = [];
      const seen = new Set<string>();

      for (const rawTag of parsed) {
        const tag = String(rawTag).trim();
        if (!tag) continue;
        const nextTag = tag === oldName ? newName : tag;
        changed = changed || nextTag !== tag;
        if (!seen.has(nextTag)) {
          seen.add(nextTag);
          nextTags.push(nextTag);
        }
      }

      if (changed) {
        updates.push({ id: row.id, tags: nextTags.length > 0 ? JSON.stringify(nextTags) : null });
      }
    } catch {
      // Ignore malformed historical tag payloads.
    }
  }

  await applyLinkTagUpdates(env, updates, updatedAt);
}

/**
 * Batches tag rewrites so a widely used tag cannot exhaust the Workers budget
 * mid-loop and leave links half-renamed.
 */
async function applyLinkTagUpdates(
  env: Env,
  updates: { id: string; tags: string | null }[],
  updatedAt: string
): Promise<void> {
  for (let index = 0; index < updates.length; index += 100) {
    const statements = updates.slice(index, index + 100).map((update) =>
      env.DB.prepare('UPDATE links SET tags = ?, updated_at = ? WHERE id = ?')
        .bind(update.tags, updatedAt, update.id)
    );
    await env.DB.batch(statements);
  }
}

export async function createTagsIfMissing(env: Env, tags: Tag[]): Promise<void> {
  const uniqueTags = [...new Map(tags.map((tag) => [tag.name, tag])).values()];
  if (uniqueTags.length === 0) return;
  for (let index = 0; index < uniqueTags.length; index += 100) {
    const statements = uniqueTags.slice(index, index + 100).map((tag) =>
      env.DB.prepare(
        'INSERT OR IGNORE INTO tags (id, name, color, description, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
      )
        .bind(tag.id, tag.name, tag.color ?? null, tag.description ?? null, tag.created_at, tag.updated_at)
    );
    await env.DB.batch(statements);
  }
}

export async function removeTagFromLinks(env: Env, name: string, updatedAt: string): Promise<void> {
  const result = await env.DB.prepare('SELECT id, tags FROM links WHERE tags LIKE ?')
    .bind(`%"${name}"%`)
    .all<{ id: string; tags: string }>();

  const updates: { id: string; tags: string | null }[] = [];

  for (const row of result.results ?? []) {
    try {
      const parsed = JSON.parse(row.tags) as unknown;
      if (!Array.isArray(parsed)) continue;

      const currentTags = parsed.map((tag) => String(tag).trim()).filter(Boolean);
      const nextTags = currentTags.filter((tag) => tag !== name);
      // The LIKE prefilter can match on wildcard characters in the tag name, so
      // skip rows the removal would not actually change.
      if (nextTags.length === currentTags.length) continue;

      updates.push({ id: row.id, tags: nextTags.length > 0 ? JSON.stringify(nextTags) : null });
    } catch {
      // Ignore malformed historical tag payloads.
    }
  }

  await applyLinkTagUpdates(env, updates, updatedAt);
}

export async function deleteTag(env: Env, id: string): Promise<void> {
  await env.DB.prepare('DELETE FROM tags WHERE id = ?').bind(id).run();
}

export async function listDomains(env: Env): Promise<Domain[]> {
  const result = await env.DB.prepare('SELECT * FROM domains ORDER BY is_default DESC, domain ASC').all<Domain>();
  return result.results ?? [];
}

export async function getDomainById(env: Env, id: string): Promise<Domain | null> {
  const result = await env.DB.prepare('SELECT * FROM domains WHERE id = ? LIMIT 1').bind(id).first<Domain>();
  return result ?? null;
}

export async function getDomainByName(env: Env, domain: string): Promise<Domain | null> {
  const result = await env.DB.prepare('SELECT * FROM domains WHERE domain = ? LIMIT 1').bind(domain).first<Domain>();
  return result ?? null;
}

/** Domain changes and the default-domain setting commit together. */
export async function createDomain(env: Env, domain: Domain): Promise<void> {
  const statements = [];
  if (domain.is_default === 1) {
    statements.push(env.DB.prepare('UPDATE domains SET is_default = 0, updated_at = ? WHERE is_default = 1').bind(domain.updated_at));
  }
  statements.push(env.DB.prepare(
    'INSERT INTO domains (id, domain, is_default, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).bind(domain.id, domain.domain, domain.is_default, domain.status, domain.created_at, domain.updated_at));
  if (domain.is_default === 1) statements.push(defaultDomainSetting(env, domain.domain, domain.updated_at));
  await env.DB.batch(statements);
}

export async function updateDomain(
  env: Env,
  id: string,
  fields: Pick<Domain, 'domain' | 'is_default' | 'status' | 'updated_at'>
): Promise<void> {
  const statements = [];
  if (fields.is_default === 1) {
    statements.push(env.DB.prepare(
      'UPDATE domains SET is_default = 0, updated_at = ? WHERE is_default = 1 AND EXISTS (SELECT 1 FROM domains WHERE id = ?)'
    ).bind(fields.updated_at, id));
  } else {
    statements.push(clearDomainSetting(env, id, fields.updated_at));
  }
  statements.push(env.DB.prepare('UPDATE domains SET domain = ?, is_default = ?, status = ?, updated_at = ? WHERE id = ?')
    .bind(fields.domain, fields.is_default, fields.status, fields.updated_at, id));
  if (fields.is_default === 1) statements.push(defaultDomainSettingFromId(env, id, fields.updated_at));
  await env.DB.batch(statements);
}

export async function setDefaultDomain(env: Env, id: string, updatedAt: string): Promise<void> {
  await env.DB.batch([
    env.DB.prepare('UPDATE domains SET is_default = 0, updated_at = ? WHERE is_default = 1 AND EXISTS (SELECT 1 FROM domains WHERE id = ?)')
      .bind(updatedAt, id),
    env.DB.prepare("UPDATE domains SET is_default = 1, status = 'active', updated_at = ? WHERE id = ?")
      .bind(updatedAt, id),
    defaultDomainSettingFromId(env, id, updatedAt),
  ]);
}

export async function deleteDomain(env: Env, id: string): Promise<void> {
  await env.DB.batch([
    clearDomainSetting(env, id, new Date().toISOString()),
    env.DB.prepare('DELETE FROM domains WHERE id = ?').bind(id),
  ]);
}

function defaultDomainSetting(env: Env, domain: string, updatedAt: string): D1PreparedStatement {
  return env.DB.prepare(
    "INSERT INTO settings (key, value, updated_at) VALUES ('default_domain', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
  ).bind(domain, updatedAt);
}

function defaultDomainSettingFromId(env: Env, id: string, updatedAt: string): D1PreparedStatement {
  return env.DB.prepare(
    "INSERT INTO settings (key, value, updated_at) SELECT 'default_domain', domain, ? FROM domains WHERE id = ? ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
  ).bind(updatedAt, id);
}

function clearDomainSetting(env: Env, id: string, updatedAt: string): D1PreparedStatement {
  return env.DB.prepare(
    "UPDATE settings SET value = '', updated_at = ? WHERE key = 'default_domain' AND EXISTS (SELECT 1 FROM domains WHERE id = ? AND is_default = 1)"
  ).bind(updatedAt, id);
}

export async function listRedirectRules(env: Env, linkId?: string): Promise<RedirectRule[]> {
  const query = linkId
    ? env.DB.prepare('SELECT * FROM redirect_rules WHERE link_id = ? ORDER BY priority ASC, created_at ASC').bind(linkId)
    : env.DB.prepare('SELECT * FROM redirect_rules ORDER BY created_at DESC');
  const result = await query.all<RedirectRule>();
  return result.results ?? [];
}

export async function getRedirectRuleById(env: Env, id: string): Promise<RedirectRule | null> {
  const result = await env.DB.prepare('SELECT * FROM redirect_rules WHERE id = ? LIMIT 1')
    .bind(id)
    .first<RedirectRule>();
  return result ?? null;
}

export async function getRedirectRulesForLink(env: Env, linkId: string): Promise<RedirectRule[]> {
  return listRedirectRules(env, linkId);
}

export async function createRedirectRule(env: Env, rule: RedirectRule): Promise<void> {
  await env.DB.prepare(
    'INSERT INTO redirect_rules (id, link_id, rule_type, rule_config, priority, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  )
    .bind(rule.id, rule.link_id, rule.rule_type, rule.rule_config, rule.priority, rule.created_at, rule.updated_at)
    .run();
}

export async function updateRedirectRule(
  env: Env,
  id: string,
  fields: Pick<RedirectRule, 'rule_type' | 'rule_config' | 'priority' | 'updated_at'>
): Promise<void> {
  await env.DB.prepare('UPDATE redirect_rules SET rule_type = ?, rule_config = ?, priority = ?, updated_at = ? WHERE id = ?')
    .bind(fields.rule_type, fields.rule_config, fields.priority, fields.updated_at, id)
    .run();
}

export async function deleteRedirectRule(env: Env, id: string): Promise<void> {
  await env.DB.prepare('DELETE FROM redirect_rules WHERE id = ?').bind(id).run();
}

export async function deleteRedirectRulesForLink(env: Env, linkId: string): Promise<void> {
  await env.DB.prepare('DELETE FROM redirect_rules WHERE link_id = ?').bind(linkId).run();
}

export async function getSettings(env: Env): Promise<Record<string, string>> {
  const result = await env.DB.prepare('SELECT * FROM settings').all<Setting>();
  const map: Record<string, string> = {};
  for (const row of result.results ?? []) {
    map[row.key] = row.value ?? '';
  }
  return map;
}

export async function getSetting(env: Env, key: string): Promise<string | null> {
  const row = await env.DB.prepare('SELECT value FROM settings WHERE key = ?').bind(key).first<{ value: string | null }>();
  return row?.value ?? null;
}

export async function setSetting(env: Env, key: string, value: string, updatedAt: string): Promise<void> {
  await env.DB.prepare(
    'INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at'
  )
    .bind(key, value, updatedAt)
    .run();
}

export async function createImportJob(env: Env, job: ImportJob): Promise<void> {
  await env.DB.prepare(
    `INSERT INTO import_jobs (id, source, filename, total_count, success_count, skipped_count, conflict_count, failed_count, status, report, created_at, completed_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      job.id, job.source, job.filename ?? null,
      job.total_count, job.success_count, job.skipped_count,
      job.conflict_count, job.failed_count, job.status,
      job.report ?? null, job.created_at, job.completed_at ?? null
    )
    .run();
}

export async function updateImportJob(env: Env, id: string, fields: Partial<ImportJob>): Promise<void> {
  const setClauses: string[] = [];
  const params: unknown[] = [];
  const allowed = ['source', 'success_count', 'skipped_count', 'conflict_count', 'failed_count', 'status', 'report', 'completed_at', 'total_count'] as const;
  for (const f of allowed) {
    if (f in fields) {
      setClauses.push(`${f} = ?`);
      params.push((fields as Record<string, unknown>)[f] ?? null);
    }
  }
  if (setClauses.length === 0) return;
  params.push(id);
  await env.DB.prepare(`UPDATE import_jobs SET ${setClauses.join(', ')} WHERE id = ?`).bind(...params).run();
}

export async function getImportJobs(env: Env): Promise<ImportJob[]> {
  const result = await env.DB.prepare('SELECT * FROM import_jobs ORDER BY created_at DESC LIMIT 50').all<ImportJob>();
  return result.results ?? [];
}

export async function getImportJobById(env: Env, id: string): Promise<ImportJob | null> {
  const result = await env.DB.prepare('SELECT * FROM import_jobs WHERE id = ? LIMIT 1').bind(id).first<ImportJob>();
  return result ?? null;
}

export interface ListAuditLogsOptions {
  action?: string;
  targetType?: string;
  keyword?: string;
  page?: number;
  pageSize?: number;
}

export async function insertAuditLog(env: Env, log: AuditLog): Promise<void> {
  await env.DB.prepare(
    `INSERT INTO audit_logs (id, action, target_type, target_id, detail, ip_hash, user_agent, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      log.id,
      log.action,
      log.target_type ?? null,
      log.target_id ?? null,
      log.detail ?? null,
      log.ip_hash ?? null,
      log.user_agent ?? null,
      log.created_at
    )
    .run();
}

export async function listAuditLogs(
  env: Env,
  options: ListAuditLogsOptions = {}
): Promise<{ items: AuditLog[]; total: number }> {
  const { action, targetType, keyword, page = 1, pageSize = 50 } = options;
  const conditions: string[] = ['1=1'];
  const params: unknown[] = [];

  if (action) {
    conditions.push('action = ?');
    params.push(action);
  }

  if (targetType) {
    conditions.push('target_type = ?');
    params.push(targetType);
  }

  if (keyword) {
    conditions.push('(action LIKE ? OR target_type LIKE ? OR target_id LIKE ? OR detail LIKE ?)');
    const kw = `%${keyword}%`;
    params.push(kw, kw, kw, kw);
  }

  const where = conditions.join(' AND ');
  const offset = (page - 1) * pageSize;

  const countResult = await env.DB.prepare(`SELECT COUNT(*) as count FROM audit_logs WHERE ${where}`)
    .bind(...params)
    .first<{ count: number }>();
  const total = countResult?.count ?? 0;

  const result = await env.DB.prepare(
    `SELECT * FROM audit_logs WHERE ${where} ORDER BY ${AUDIT_ORDER_BY} LIMIT ? OFFSET ?`
  )
    .bind(...params, pageSize, offset)
    .all<AuditLog>();

  return { items: result.results ?? [], total };
}

export async function createBackupRecord(env: Env, backup: Backup): Promise<void> {
  await env.DB.prepare(
    'INSERT INTO backups (id, filename, storage, size, status, created_at) VALUES (?, ?, ?, ?, ?, ?)'
  )
    .bind(
      backup.id,
      backup.filename,
      backup.storage,
      backup.size ?? null,
      backup.status,
      backup.created_at
    )
    .run();
}

export async function listBackups(env: Env): Promise<Backup[]> {
  const result = await env.DB.prepare('SELECT * FROM backups ORDER BY created_at DESC LIMIT 100').all<Backup>();
  return result.results ?? [];
}

export async function getBackupById(env: Env, id: string): Promise<Backup | null> {
  const result = await env.DB.prepare('SELECT * FROM backups WHERE id = ? LIMIT 1').bind(id).first<Backup>();
  return result ?? null;
}

export async function getLatestCompletedBackup(env: Env): Promise<Backup | null> {
  const result = await env.DB.prepare(
    "SELECT * FROM backups WHERE status = 'completed' ORDER BY created_at DESC LIMIT 1"
  ).first<Backup>();
  return result ?? null;
}

export async function listBackupsBefore(env: Env, cutoff: string): Promise<Backup[]> {
  const result = await env.DB.prepare(
    'SELECT * FROM backups WHERE created_at < ? ORDER BY created_at ASC LIMIT 1000'
  )
    .bind(cutoff)
    .all<Backup>();
  return result.results ?? [];
}

export async function deleteBackupRecord(env: Env, id: string): Promise<void> {
  await env.DB.prepare('DELETE FROM backups WHERE id = ?').bind(id).run();
}

export async function listApiTokens(env: Env): Promise<ApiToken[]> {
  const result = await env.DB.prepare(
    'SELECT id, name, scopes, last_used_at, created_at, revoked_at FROM api_tokens ORDER BY created_at DESC'
  ).all<Omit<ApiTokenRecord, 'token_hash'>>();

  return (result.results ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    scopes: parseApiTokenScopes(row.scopes),
    last_used_at: row.last_used_at ?? null,
    created_at: row.created_at,
    revoked_at: row.revoked_at ?? null,
  }));
}

export async function createApiTokenRecord(env: Env, token: ApiTokenRecord): Promise<void> {
  await env.DB.prepare(
    'INSERT INTO api_tokens (id, name, token_hash, scopes, last_used_at, created_at, revoked_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  )
    .bind(
      token.id,
      token.name,
      token.token_hash,
      token.scopes,
      token.last_used_at ?? null,
      token.created_at,
      token.revoked_at ?? null
    )
    .run();
}

export async function getActiveApiTokenByHash(env: Env, tokenHash: string): Promise<ApiTokenRecord | null> {
  const result = await env.DB.prepare(
    'SELECT * FROM api_tokens WHERE token_hash = ? AND revoked_at IS NULL LIMIT 1'
  )
    .bind(tokenHash)
    .first<ApiTokenRecord>();
  return result ?? null;
}

export async function touchApiTokenLastUsed(env: Env, id: string, lastUsedAt: string): Promise<void> {
  await env.DB.prepare('UPDATE api_tokens SET last_used_at = ? WHERE id = ?')
    .bind(lastUsedAt, id)
    .run();
}

export async function revokeApiToken(env: Env, id: string, revokedAt: string): Promise<boolean> {
  const result = await env.DB.prepare(
    'UPDATE api_tokens SET revoked_at = ? WHERE id = ? AND revoked_at IS NULL'
  )
    .bind(revokedAt, id)
    .run();
  return (result.meta.changes ?? 0) > 0;
}

export function parseApiTokenScopes(value: string): ApiTokenScope[] {
  try {
    const parsed = JSON.parse(value) as unknown;
    if (Array.isArray(parsed)) {
      const scopes = parsed.filter((scope): scope is ApiTokenScope =>
        scope === 'read' || scope === 'write' || scope === 'admin'
      );
      return scopes.length > 0 ? [...new Set(scopes)] : ['read'];
    }
  } catch {
    // Fall through to legacy comma-separated parsing.
  }

  const scopes = value
    .split(',')
    .map((scope) => scope.trim())
    .filter((scope): scope is ApiTokenScope =>
      scope === 'read' || scope === 'write' || scope === 'admin'
    );
  return scopes.length > 0 ? [...new Set(scopes)] : ['read'];
}

// ---------------------------------------------------------------------------
// Cache warmup helpers — 供 cache/warmup.ts 调用，保持 SQL 集中在此文件
// ---------------------------------------------------------------------------

/** warmup 所需的链接字段 */
export interface WarmupLink {
  id: string;
  domain: string | null;
  slug: string;
  long_url: string;
  redirect_type: number;
  status: string;
  expires_at: string | null;
  max_clicks: number | null;
  warning_enabled: number;
}

/**
 * 查询热门活跃链接，用于 KV 缓存预热
 * @param minClicks 最小点击数阈值（默认 50）
 * @param limit 最多返回条数（默认 1000）
 */
export async function getPopularLinksForWarmup(
  env: Env,
  minClicks = 50,
  limit = 1000
): Promise<WarmupLink[]> {
  const result = await env.DB.prepare(`
    SELECT id, domain, slug, long_url, redirect_type, status,
           expires_at, max_clicks, warning_enabled
    FROM links
    WHERE status = 'active'
      AND password_hash IS NULL
      AND (expires_at IS NULL OR expires_at > datetime('now'))
      AND (max_clicks IS NULL OR clicks < max_clicks)
      AND clicks > ?
    ORDER BY clicks DESC
    LIMIT ?
  `).bind(minClicks, limit).all();
  return (result.results ?? []) as unknown as WarmupLink[];
}

/**
 * 游标分页查询所有链接的 domain/slug，用于全量清缓存
 * 按 slug 排序以支持稳定游标翻页。
 */
export async function listDistinctLinkDomainSlugs(
  env: Env,
  offset: number,
  limit: number
): Promise<{ domain: string | null; slug: string }[]> {
  const result = await env.DB.prepare(
    `SELECT DISTINCT domain, slug FROM links ORDER BY slug, COALESCE(domain, '') LIMIT ? OFFSET ?`
  ).bind(limit, offset).all();
  return (result.results ?? []) as { domain: string | null; slug: string }[];
}
