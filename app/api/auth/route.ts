import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  signSession,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/auth";

// POST /api/auth — login: verify password, set signed httpOnly cookie (§9).
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!verifyPassword(body?.password)) {
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, signSession(), sessionCookieOptions());
  return res;
}

// DELETE /api/auth — logout: clear the cookie.
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", sessionCookieOptions(0));
  return res;
}
