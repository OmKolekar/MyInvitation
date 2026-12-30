const BLOCKED_SCRIPT_SCHEMES = [
  ['java', 'script:'].join(''),
  ['vb', 'script:'].join('')
];
const UNSAFE_MARKUP_PATTERN =
  /(<\s*\/?\s*[a-z][^>]*>|data\s*:\s*text\/html|on\w+\s*=)/i;

/**
 * Removes ASCII control characters while preserving normal newlines when requested.
 */
export function stripControlChars(input: string, preserveNewlines = false): string {
  let withoutControls = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    const isAllowedWhitespace = code === 0x09 || code === 0x0a || code === 0x0d;
    if ((code >= 0x20 && code !== 0x7f) || isAllowedWhitespace) {
      withoutControls += input[i];
    }
  }
  if (preserveNewlines) {
    return withoutControls.replace(/\r\n?/g, '\n');
  }
  return withoutControls.replace(/[\r\n]+/g, ' ');
}

/**
 * Normalizes and length-caps plain display text.
 */
export function normalizePlainText(
  input: string,
  maxLength: number,
  preserveNewlines = false
): string {
  const cleaned = stripControlChars(input, preserveNewlines).trim();
  if (cleaned.length <= maxLength) {
    return cleaned;
  }
  return cleaned.slice(0, maxLength);
}

/**
 * Detects HTML tags, inline event handlers, or dangerous URI schemes in user input.
 */
export function containsUnsafeMarkup(input: string): boolean {
  if (UNSAFE_MARKUP_PATTERN.test(input)) {
    return true;
  }
  const compactLower = input.replace(/\s+/g, '').toLowerCase();
  return BLOCKED_SCRIPT_SCHEMES.some((scheme) => compactLower.includes(scheme));
}

/**
 * Escapes arbitrary strings for safe inclusion in RFC 5545 (.ics) text properties.
 */
export function escapeIcsText(input: string, maxLength = 500): string {
  const normalized = normalizePlainText(input, maxLength, true);
  return normalized
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}
