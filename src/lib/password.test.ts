import { describe, expect, it } from 'vitest';
import { hashPassword, passwordError, usernameError, verifyPassword } from './password';

describe('passwords', () => {
  it('hashes with a random salt and verifies', () => {
    const a = hashPassword('correct horse'), b = hashPassword('correct horse');
    expect(a).not.toBe(b);
    expect(a.startsWith('scrypt:')).toBe(true);
    expect(verifyPassword('correct horse', a)).toBe(true);
    expect(verifyPassword('correct horse', b)).toBe(true);
    expect(verifyPassword('wrong', a)).toBe(false);
    expect(verifyPassword('correct horse', 'plain:nope')).toBe(false);
    expect(verifyPassword('x', '')).toBe(false);
  });

  it('checks account inputs', () => {
    expect(usernameError('jo')).toMatch(/3 to 32/);
    expect(usernameError('.jo')).toMatch(/start with/);
    expect(usernameError('shop admin')).toMatch(/letters, digits/);
    expect(usernameError(' hance.hardy-1 ')).toBeNull();
    // An email address is a username too, however long; a malformed one is refused.
    for (const ok of ['pat@example.com', ' Pat.Smith+shop@mail.example.co.uk ', 'a_b%c-d@sub-domain.example.org', 'a.very.long.address.for.a.cabinet.shop@example.com']) expect(usernameError(ok)).toBeNull();
    for (const bad of ['pat@', '@example.com', 'pat@example', 'pat@@example.com', 'pat smith@example.com', 'pat@exa mple.com', 'pat@-example.com', 'pat@example..com', `${'x'.repeat(250)}@example.com`]) expect(usernameError(bad)).toMatch(/email address/);
    expect(passwordError('short')).toMatch(/at least 8/);
    expect(passwordError('long enough')).toBeNull();
  });
});
