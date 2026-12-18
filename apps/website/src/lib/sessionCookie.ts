export const SESSION_COOKIE_NAME = 'studyverse_session';
export const SESSION_COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 ngày

export interface SessionCookiePayload {
  email: string;
  role: 'STUDENT' | 'ADMIN';
  issuedAt: number;
}

export function setSessionCookie(
  payload: Omit<SessionCookiePayload, 'issuedAt'>,
  remember = true,
): void {
  if (typeof document === 'undefined') return;

  const value = encodeURIComponent(
    JSON.stringify({
      email: payload.email.toLowerCase(),
      role: payload.role,
      issuedAt: Date.now(),
    } satisfies SessionCookiePayload),
  );

  const secureAttr =
    typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  const maxAgeAttr = remember ? `; Max-Age=${SESSION_COOKIE_MAX_AGE}` : '';

  document.cookie = `${SESSION_COOKIE_NAME}=${value}; Path=/; SameSite=Lax${maxAgeAttr}${secureAttr}`;
}

export function getSessionCookie(): SessionCookiePayload | null {
  if (typeof document === 'undefined') return null;

  const pairs = document.cookie ? document.cookie.split('; ') : [];
  const prefix = `${SESSION_COOKIE_NAME}=`;

  for (const pair of pairs) {
    if (!pair.startsWith(prefix)) continue;
    try {
      const raw = decodeURIComponent(pair.slice(prefix.length));
      const parsed = JSON.parse(raw) as Partial<SessionCookiePayload>;
      if (
        typeof parsed.email === 'string' &&
        parsed.email.includes('@') &&
        (parsed.role === 'ADMIN' || parsed.role === 'STUDENT')
      ) {
        return {
          email: parsed.email.toLowerCase(),
          role: parsed.role,
          issuedAt: typeof parsed.issuedAt === 'number' ? parsed.issuedAt : Date.now(),
        };
      }
    } catch {
      return null;
    }
  }

  return null;
}

export function clearSessionCookie(): void {
  if (typeof document === 'undefined') return;
  const secureAttr =
    typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${SESSION_COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax${secureAttr}`;
}
