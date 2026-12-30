import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizeUrl,
  sanitizeHttpsUrl,
  sanitizeTelHref,
  escapeIcsText,
  validateLocale,
  validateRsvpInput,
  isWithinCooldown
} from '../src/index.ts';

test('sanitizeUrl allows https, mailto, tel and rejects dangerous schemes', () => {
  assert.equal(sanitizeUrl('https://maps.google.com/?q=Udaipur'), 'https://maps.google.com/?q=Udaipur');
  assert.equal(sanitizeUrl('mailto:royal@example.com'), 'mailto:royal@example.com');
  assert.equal(sanitizeUrl('tel:+919820000000'), 'tel:+919820000000');
  assert.equal(sanitizeUrl(['java', 'script:alert(1)'].join('')), null);
  assert.equal(sanitizeUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(sanitizeUrl('//evil.example/redirect'), null);
  assert.equal(sanitizeUrl('https://user:pass@evil.example'), null);
  assert.equal(sanitizeHttpsUrl('http://insecure.example'), null);
  assert.equal(sanitizeTelHref('+91 98200-11223'), 'tel:+919820011223');
});

test('escapeIcsText escapes RFC 5545 special characters safely', () => {
  assert.equal(
    escapeIcsText('City Palace, Udaipur; Hall 1\nWelcome\\All'),
    'City Palace\\, Udaipur\\; Hall 1\\nWelcome\\\\All'
  );
});

test('validateLocale restricts to mr, hi, en with mr fallback', () => {
  assert.equal(validateLocale('mr'), 'mr');
  assert.equal(validateLocale(' HI '), 'hi');
  assert.equal(validateLocale('en'), 'en');
  assert.equal(validateLocale('fr'), 'mr');
  assert.equal(validateLocale('<script>'), 'mr');
});

test('validateRsvpInput accepts Devanagari and blocks XSS/honeypot', () => {
  const valid = validateRsvpInput(
    {
      guestName: 'राजेश देशमुख',
      phone: '+91 98220 12345',
      guestCount: 3,
      mealPreference: 'veg',
      attendingEventIds: ['haldi', 'pheras'],
      blessingNote: 'शुभम भवतु!',
      honeypotWebsite: ''
    },
    ['haldi', 'mehendi', 'pheras']
  );
  assert.equal(valid.ok, true);

  const bot = validateRsvpInput(
    {
      guestName: 'Rajesh',
      phone: '9822012345',
      guestCount: 1,
      mealPreference: 'veg',
      attendingEventIds: ['haldi'],
      blessingNote: '',
      honeypotWebsite: 'https://spam.example'
    },
    ['haldi']
  );
  assert.deepEqual(bot, { ok: false, errorCode: 'BOT_DETECTED' });

  const xssNote = validateRsvpInput(
    {
      guestName: 'Rajesh',
      phone: '9822012345',
      guestCount: 1,
      mealPreference: 'jain',
      attendingEventIds: ['haldi'],
      blessingNote: '<img src=x onerror=alert(1)>',
      honeypotWebsite: ''
    },
    ['haldi']
  );
  assert.deepEqual(xssNote, { ok: false, errorCode: 'INVALID_NOTE' });

  const jsSchemeNote = validateRsvpInput(
    {
      guestName: 'Rajesh',
      phone: '9822012345',
      guestCount: 1,
      mealPreference: 'veg',
      attendingEventIds: ['haldi'],
      blessingNote: ['java', 'script:alert(1)'].join(''),
      honeypotWebsite: ''
    },
    ['haldi']
  );
  assert.deepEqual(jsSchemeNote, { ok: false, errorCode: 'INVALID_NOTE' });
});

test('isWithinCooldown enforces rate limit window', () => {
  assert.equal(isWithinCooldown(null, 20000, 15000), false);
  assert.equal(isWithinCooldown(10000, 20000, 15000), true);
  assert.equal(isWithinCooldown(10000, 26000, 15000), false);
});
