import { NextRequest, NextResponse } from "next/server";
import { AUTH_BASE } from "@/lib/auth/config";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const refreshToken = request.cookies.get("refreshToken")?.value;
  if (!refreshToken) {
    return NextResponse.json({ ok: false, message: "Session has expired." }, { status: 401 });
  }
  if (!AUTH_BASE) {
    return NextResponse.json({ ok: false, message: "Auth API is not configured." }, { status: 500 });
  }

  try {
    const response = await fetch(`${AUTH_BASE}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    });
    const payload = await response.json().catch(() => ({}));
    const nextResponse = NextResponse.json(payload, { status: response.status });

    for (const cookie of response.headers.getSetCookie?.() ?? []) {
      nextResponse.headers.append(
        "set-cookie",
        cookie.replace(/;\s*Domain=[^;]*/i, "").replace(/;\s*Path=[^;]*/i, "") + "; Path=/; SameSite=Lax",
      );
    }

    for (const name of ["accessToken", "refreshToken"] as const) {
      const token = payload?.data?.[name] ?? payload?.[name];
      if (token) {
        nextResponse.cookies.set(name, token, { httpOnly: true, sameSite: "lax", path: "/" });
      }
    }
    return nextResponse;
  } catch (error) {
    return NextResponse.json(
      { ok: false, message: error instanceof Error ? error.message : "Session refresh failed." },
      { status: 500 },
    );
  }
}
