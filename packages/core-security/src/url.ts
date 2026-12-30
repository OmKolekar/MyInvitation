const DEFAULT_ALLOWED_PROTOCOLS = new Set<string>(['https:', 'mailto:', 'tel:']);

function hasControlChar(value: string): boolean {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) {
      return true;
    }
  }
  return false;
}

/**
 * Validates and normalizes external/contact URLs against a strict protocol allowlist.
 * Rejects scripting/data URI schemes, relative protocol URLs, and embedded credentials.
 */
export function sanitizeUrl(
  rawUrl: string | undefined | null,
  allowedProtocols: ReadonlySet<string> = DEFAULT_ALLOWED_PROTOCOLS
): string | null {
  if (typeof rawUrl !== 'string') {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('//') || hasControlChar(trimmed)) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (!allowedProtocols.has(parsed.protocol)) {
      return null;
    }
    if (parsed.username || parsed.password) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Allows only strict HTTPS URLs (e.g., map links or RSVP API endpoints).
 */
export function sanitizeHttpsUrl(rawUrl: string | undefined | null): string | null {
  return sanitizeUrl(rawUrl, new Set<string>(['https:']));
}

/**
 * Produces a validated tel: URI from a raw phone string.
 */
export function sanitizeTelHref(rawPhone: string | undefined | null): string | null {
  if (typeof rawPhone !== 'string') {
    return null;
  }
  const cleaned = rawPhone.replace(/[^\d+]/g, '');
  if (!/^\+?\d{7,15}$/.test(cleaned)) {
    return null;
  }
  return `tel:${cleaned}`;
}
