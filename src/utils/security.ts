const ALLOWED_PROTOCOLS = new Set(['https:', 'http:', 'mailto:']);
const FALLBACK_SAFE_URL = 'https://github.com/Kalel225';

/**
 * Validates and sanitizes external links and in-page hashes to prevent
 * javascript:, data:, or vbscript: URI injections.
 */
export function sanitizeExternalUrl(rawUrl: string): string {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return FALLBACK_SAFE_URL;
  }
  const trimmed = rawUrl.trim().replace(/[\u0000-\u001F\u007F]/g, '');
  if (!trimmed) {
    return FALLBACK_SAFE_URL;
  }

  // Allow safe in-page hash anchors (e.g., #ouest-dynamics)
  if (/^#[a-zA-Z0-9_-]+$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return FALLBACK_SAFE_URL;
    }
    return parsed.toString();
  } catch {
    if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(trimmed)) {
      try {
        const parsed = new URL(`https://${trimmed}`);
        if (ALLOWED_PROTOCOLS.has(parsed.protocol)) {
          return parsed.toString();
        }
      } catch {
        return FALLBACK_SAFE_URL;
      }
    }
    return FALLBACK_SAFE_URL;
  }
}

/**
 * Strips HTML tags and control characters and enforces a strict maximum length.
 */
export function sanitizeTextInput(raw: string, maxLength = 200): string {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .replace(/<[^>]*>?/gm, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates an email address format safely without catastrophic backtracking.
 */
export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== 'string' || email.length > 120) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}
