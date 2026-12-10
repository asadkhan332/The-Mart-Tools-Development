// Admin sign-in token. Used by src/proxy.ts and by server code, so it only
// uses Web Crypto (works in every Next.js runtime) and reads no globals.
//
// The token is "<expiry ms>.<HMAC-SHA256(ADMIN_PASSWORD, expiry)>". It holds no
// secret itself, and changing ADMIN_PASSWORD signs everyone out.

export const ADMIN_COOKIE = "tmt_admin";
export const SESSION_DAYS = 7;
export const PASSWORD_MIN_LENGTH = 12;

const encoder = new TextEncoder();

/** The admin password from env vars, or null if it is missing or too short. */
export function getAdminPassword(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < PASSWORD_MIN_LENGTH) return null;
  return password;
}

async function sign(password: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign("HMAC", key, encoder.encode(`tmt-admin-v1:${message}`));
  return Array.from(new Uint8Array(mac), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Compares two strings in time that doesn't depend on where they differ. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function createSessionToken(password: string): Promise<{ token: string; expires: Date }> {
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const expiry = String(expires.getTime());
  return { token: `${expiry}.${await sign(password, expiry)}`, expires };
}

export async function isValidSessionToken(token: string | undefined): Promise<boolean> {
  const password = getAdminPassword();
  if (!password || !token) return false;
  const [expiry, mac, extra] = token.split(".");
  if (!expiry || !mac || extra !== undefined || !/^\d+$/.test(expiry)) return false;
  if (Number(expiry) <= Date.now()) return false;
  return safeEqual(mac, await sign(password, expiry));
}

/** Checks a typed password against ADMIN_PASSWORD without leaking timing. */
export async function isCorrectPassword(typed: string): Promise<boolean> {
  const password = getAdminPassword();
  if (!password) return false;
  // Compare HMACs of both, so the comparison length never depends on the input.
  return safeEqual(await sign(password, `pw:${typed}`), await sign(password, `pw:${password}`));
}
