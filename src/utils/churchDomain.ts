import type { Church } from '../data/mockChurches';

export const EOTC_ROOT_DOMAIN = 'eotc.org';

const RESERVED_SUBDOMAINS = new Set(['www', 'eotc', 'api', 'admin', 'cdn', 'mail']);

export interface ResolvedChurchTenant {
  church: Church;
  mode: 'subdomain' | 'path' | 'query';
}

/**
 * Resolve whether the current browser URL points to an individual church's public page.
 * Priority:
 *  1. Subdomain: e.g. `holytrinity.eotc.org` or `holytrinity.localhost`
 *  2. Path:      e.g. `/churches/holytrinity`
 *  3. Query:     e.g. `/?church=holytrinity` (useful for instant local preview)
 */
export function resolveChurchFromLocation(
  churches: Church[],
  loc: Pick<Location, 'hostname' | 'pathname' | 'search'> = window.location
): ResolvedChurchTenant | null {
  const host = loc.hostname.toLowerCase().replace(/^www\./, '');

  // 1. Subdomain matching (skip raw IPv4/IPv6 addresses)
  const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(':');
  if (!isIp && host !== 'localhost' && host !== EOTC_ROOT_DOMAIN) {
    const parts = host.split('.');
    // Matches `slug.localhost` (2 parts) or `slug.eotc.org` (3+ parts)
    const isLocalSubdomain = parts.length === 2 && parts[1] === 'localhost';
    const isProductionSubdomain = parts.length >= 3;

    if (isLocalSubdomain || isProductionSubdomain) {
      const candidate = parts[0];
      if (!RESERVED_SUBDOMAINS.has(candidate)) {
        const match = churches.find((c) => c.slug === candidate);
        if (match) {
          return { church: match, mode: 'subdomain' };
        }
      }
    }
  }

  // 2. Clean path matching (`/churches/:slug`)
  const pathMatch = loc.pathname.match(/^\/churches\/([a-z0-9-]+)\/?$/i);
  if (pathMatch) {
    const slug = pathMatch[1].toLowerCase();
    const match = churches.find((c) => c.slug === slug);
    if (match) {
      return { church: match, mode: 'path' };
    }
  }

  // 3. Query param matching (`?church=:slug`)
  const params = new URLSearchParams(loc.search);
  const querySlug = params.get('church')?.toLowerCase().trim();
  if (querySlug) {
    const match = churches.find((c) => c.slug === querySlug);
    if (match) {
      return { church: match, mode: 'query' };
    }
  }

  return null;
}

/**
 * Returns the canonical public subdomain display domain for a church (e.g. `holytrinity.eotc.org`).
 */
export function getChurchSubdomainHost(church: Church): string {
  return `${church.slug}.${EOTC_ROOT_DOMAIN}`;
}

/**
 * Returns the full canonical subdomain URL (`https://holytrinity.eotc.org`).
 */
export function getChurchSubdomainUrl(church: Church): string {
  return `https://${getChurchSubdomainHost(church)}`;
}

/**
 * Returns a shareable/openable URL appropriate for the current environment:
 * - On localhost: `http://localhost:PORT/?church=<slug>` (works immediately with zero DNS config)
 * - In production under eotc.org: `https://<slug>.eotc.org`
 */
export function getChurchPublicUrl(church: Church, loc: Location = window.location): string {
  const host = loc.hostname.toLowerCase();
  if (host === 'localhost' || host === '127.0.0.1' || host.endsWith('.localhost')) {
    return `${loc.protocol}//${loc.host}/?church=${church.slug}`;
  }
  if (host === EOTC_ROOT_DOMAIN || host.endsWith(`.${EOTC_ROOT_DOMAIN}`)) {
    return getChurchSubdomainUrl(church);
  }
  return `${loc.origin}/?church=${church.slug}`;
}

/**
 * Returns the root EOTC portal URL when navigating back from a church subdomain.
 */
export function getMainPortalUrl(loc: Location = window.location): string {
  const host = loc.hostname.toLowerCase();
  if (host.endsWith('.localhost')) {
    const port = loc.port ? `:${loc.port}` : '';
    return `${loc.protocol}//localhost${port}/`;
  }
  if (host.endsWith(`.${EOTC_ROOT_DOMAIN}`)) {
    return `https://${EOTC_ROOT_DOMAIN}`;
  }
  return '/';
}
