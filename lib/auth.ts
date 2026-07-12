import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";

// Owner auth (TZ §9): password → signed, httpOnly, secure, sameSite=lax cookie.
// No auth library — a single HMAC-SHA256 signature over `owner:<expiry>` is all
// this needs. The write routes call isOwner() server-side; hiding UI buttons is
// NOT security (§9 non-negotiable).

export const SESSION_COOKIE = "portfolio_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days, seconds

function secret(): string {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET is not set — cannot sign/verify sessions");
  return s;
}

function hmac(value: string): string {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

/** Sign a fresh session token: `owner:<expiryMs>.<sig>`. */
export function signSession(): string {
  const value = `owner:${Date.now() + MAX_AGE * 1000}`;
  return `${value}.${hmac(value)}`;
}

function isValid(token: string | undefined): boolean {
  if (!token) return false;
  const dot = token.lastIndexOf(".");
  if (dot < 0) return false;
  const value = token.slice(0, dot);
  const sig = token.slice(dot + 1);

  const expected = hmac(value);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;

  const [subject, expiry] = value.split(":");
  const exp = Number(expiry);
  return subject === "owner" && Number.isFinite(exp) && Date.now() < exp;
}

/** Read the request cookie and confirm a valid, unexpired owner session. */
export async function isOwner(): Promise<boolean> {
  const store = await cookies();
  return isValid(store.get(SESSION_COOKIE)?.value);
}

/** Constant-time compare of a submitted password against ADMIN_PASSWORD. */
export function verifyPassword(input: unknown): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof input !== "string") return false;
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Cookie options for set (login) and clear (logout). */
export function sessionCookieOptions(maxAge: number = MAX_AGE) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}
