import { NextRequest, NextResponse } from "next/server";
import { AUTH_BASE } from "@/lib/auth/config";

export const dynamic = "force-dynamic";

function accessTokenNeedsRefresh(token: string | undefined) {
  if (!token) return true;
  try {
    const payload = token.split(".")[1];
    if (!payload) return false;
    const decoded = JSON.parse(Buffer.from(payload, "base64").toString("utf8")) as { exp?: number };
    return typeof decoded.exp === "number" && decoded.exp * 1000 <= Date.now() + 60_000;
  } catch {
    return false;
  }
}

async function getRefreshedTokens(request: NextRequest) {
  const refreshToken = request.cookies.get("refreshToken")?.value;
  if (!refreshToken || !AUTH_BASE) return null;

  const upstream = await fetch(`${AUTH_BASE}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ refreshToken }),
    cache: "no-store",
  }).catch(() => null);

  if (!upstream?.ok) return null;
  const payload = await upstream.json().catch(() => ({}));
  const setCookies: string[] = [];

  for (const cookie of upstream.headers.getSetCookie?.() ?? []) {
    setCookies.push(cookie.replace(/;\s*Domain=[^;]*/i, "").replace(/;\s*Path=[^;]*/i, "") + "; Path=/; SameSite=Lax");
  }

  const tokens: Partial<Record<"accessToken" | "refreshToken", string>> = {};
  for (const name of ["accessToken", "refreshToken"] as const) {
    const token = payload?.data?.[name] ?? payload?.[name];
    if (token) tokens[name] = token;
  }
  if (!tokens.accessToken && setCookies.length === 0) return null;
  return { tokens, setCookies };
}

export async function GET(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  if (refreshToken && accessTokenNeedsRefresh(accessToken)) {
    const refreshed = await getRefreshedTokens(request);
    const response = NextResponse.json(
      { authenticated: Boolean(refreshed) },
      { headers: { "Cache-Control": "no-store" } },
    );
    if (refreshed) {
      for (const cookie of refreshed.setCookies) response.headers.append("set-cookie", cookie);
      for (const name of ["accessToken", "refreshToken"] as const) {
        const token = refreshed.tokens[name];
        if (token) response.cookies.set(name, token, { httpOnly: true, sameSite: "lax", path: "/" });
      }
    }
    return response;
  }

  return NextResponse.json(
    { authenticated: Boolean(accessToken || refreshToken) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
