import { containsUnsafeMarkup, normalizePlainText } from './sanitize.ts';
import { sanitizeHttpsUrl } from './url.ts';

export const MEAL_PREFERENCES = ['veg', 'jain', 'vegan'] as const;
export type MealPreference = (typeof MEAL_PREFERENCES)[number];

export type RsvpErrorCode =
  | 'INVALID_NAME'
  | 'INVALID_PHONE'
  | 'INVALID_GUEST_COUNT'
  | 'INVALID_MEAL'
  | 'NO_EVENTS_SELECTED'
  | 'INVALID_NOTE'
  | 'BOT_DETECTED'
  | 'RATE_LIMITED'
  | 'SUBMISSION_FAILED';

export interface RsvpSubmissionInput {
  guestName: string;
  phone: string;
  guestCount: number;
  mealPreference: string;
  attendingEventIds: readonly string[];
  blessingNote: string;
  honeypotWebsite: string;
}

export interface ValidatedRsvpPayload {
  guestName: string;
  phone: string;
  guestCount: number;
  mealPreference: MealPreference;
  attendingEventIds: string[];
  blessingNote: string;
}

export type RsvpValidationResult =
  | { ok: true; data: ValidatedRsvpPayload }
  | { ok: false; errorCode: RsvpErrorCode };

// Allows Devanagari, Latin letters, spaces, dots, apostrophes, and hyphens.
const SAFE_NAME_PATTERN = /^[\p{Script=Devanagari}A-Za-z\s.'-]{2,80}$/u;
const SAFE_PHONE_PATTERN = /^\+?[\d\s()-]{7,20}$/;
const MEAL_SET = new Set<string>(MEAL_PREFERENCES);

export const RSVP_COOLDOWN_MS = 15_000;

/**
 * Checks whether enough time has elapsed since the previous RSVP submission.
 */
export function isWithinCooldown(
  lastSubmittedAtMs: number | null,
  nowMs: number = Date.now(),
  cooldownMs: number = RSVP_COOLDOWN_MS
): boolean {
  if (lastSubmittedAtMs === null) {
    return false;
  }
  return nowMs - lastSubmittedAtMs < cooldownMs;
}

/**
 * Strictly validates and sanitizes RSVP input before any network call or UI confirmation.
 */
export function validateRsvpInput(
  input: RsvpSubmissionInput,
  allowedEventIds: readonly string[]
): RsvpValidationResult {
  if (input.honeypotWebsite.trim().length > 0) {
    return { ok: false, errorCode: 'BOT_DETECTED' };
  }

  const guestName = normalizePlainText(input.guestName, 80);
  if (!SAFE_NAME_PATTERN.test(guestName) || containsUnsafeMarkup(guestName)) {
    return { ok: false, errorCode: 'INVALID_NAME' };
  }

  const phone = normalizePlainText(input.phone, 20);
  const digitCount = phone.replace(/\D/g, '').length;
  if (!SAFE_PHONE_PATTERN.test(phone) || digitCount < 7 || digitCount > 15) {
    return { ok: false, errorCode: 'INVALID_PHONE' };
  }

  if (!Number.isInteger(input.guestCount) || input.guestCount < 1 || input.guestCount > 10) {
    return { ok: false, errorCode: 'INVALID_GUEST_COUNT' };
  }

  if (!MEAL_SET.has(input.mealPreference)) {
    return { ok: false, errorCode: 'INVALID_MEAL' };
  }

  const allowedSet = new Set(allowedEventIds);
  const selectedEvents = Array.from(
    new Set(input.attendingEventIds.filter((id) => allowedSet.has(id)))
  );
  if (selectedEvents.length === 0) {
    return { ok: false, errorCode: 'NO_EVENTS_SELECTED' };
  }

  const blessingNote = normalizePlainText(input.blessingNote, 300, true);
  if (containsUnsafeMarkup(blessingNote)) {
    return { ok: false, errorCode: 'INVALID_NOTE' };
  }

  return {
    ok: true,
    data: {
      guestName,
      phone,
      guestCount: input.guestCount,
      mealPreference: input.mealPreference as MealPreference,
      attendingEventIds: selectedEvents,
      blessingNote
    }
  };
}

export interface RsvpDispatchOptions {
  endpointUrl?: string | null;
  occasionSlug: string;
  csrfToken?: string;
}

export interface RsvpDispatchResult {
  ok: boolean;
  mode: 'remote' | 'local-preview';
  errorCode?: RsvpErrorCode;
}

/**
 * Origin-aware, CSRF-ready submission adapter.
 * Falls back to deterministic local confirmation when no HTTPS endpoint is configured.
 */
export async function submitRsvpPayload(
  payload: ValidatedRsvpPayload,
  options: RsvpDispatchOptions
): Promise<RsvpDispatchResult> {
  const safeEndpoint = sanitizeHttpsUrl(options.endpointUrl);
  if (!safeEndpoint || safeEndpoint.endsWith('.example.invalid/api/v1/submit')) {
    return { ok: true, mode: 'local-preview' };
  }

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest'
    };
    if (options.csrfToken) {
      headers['X-CSRF-Token'] = normalizePlainText(options.csrfToken, 128);
    }

    const response = await fetch(safeEndpoint, {
      method: 'POST',
      mode: 'cors',
      credentials: 'same-origin',
      headers,
      body: JSON.stringify({
        occasion: normalizePlainText(options.occasionSlug, 64),
        ...payload
      })
    });

    if (!response.ok) {
      return { ok: false, mode: 'remote', errorCode: 'SUBMISSION_FAILED' };
    }
    return { ok: true, mode: 'remote' };
  } catch {
    // Generic error only — never expose raw network/stack details to UI.
    return { ok: false, mode: 'remote', errorCode: 'SUBMISSION_FAILED' };
  }
}
