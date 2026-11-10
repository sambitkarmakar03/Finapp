// middleware.ts only checks that AUTH_COOKIE exists; the real auth check is the JWT on the API.
export const AUTH_COOKIE = 'volatility-analyzer-session'
const MAX_AGE = 60 * 60 * 24 // matches JWT_EXPIRE_HOURS=24

function write(name: string, value: string, maxAge: number) {
  if (typeof document === 'undefined') return
  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`
}
export function setAuthCookie() { write(AUTH_COOKIE, '1', MAX_AGE) }
export function clearAuthCookie() { write(AUTH_COOKIE, '', 0) }
