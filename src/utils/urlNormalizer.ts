/**
 * Canonicalizes a URL string for duplicate comparison on the client while
 * preserving meaningful path case, query parameters, and fragments.
 */
export const normalizeUrl = (rawUrl: string): string => {
  const trimmed = rawUrl.trim();

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return trimmed;
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return trimmed;
  }

  if (parsed.pathname.length > 1 && parsed.pathname.endsWith('/')) {
    parsed.pathname = parsed.pathname.replace(/\/+$/, '') || '/';
  }

  if (parsed.search) {
    parsed.searchParams.sort();
  } else {
    parsed.search = '';
  }

  if (!parsed.hash) {
    parsed.hash = '';
  }

  return parsed.toString();
};
