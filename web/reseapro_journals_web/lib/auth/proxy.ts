import { NextResponse } from "next/server";
import { APP_UUID, AUTH_BASE } from "./config";

export async function proxyAuthRequest(request: Request, endpoint: string) {
  if (!AUTH_BASE) {
    return NextResponse.json({ message: "Auth API is not configured." }, { status: 500 });
  }

  try {
    const body = await request.json();
    const response = await fetch(`${AUTH_BASE}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    const payload = await response.json().catch(() => ({}));
    const nextResponse = NextResponse.json(payload, { status: response.status });
    const setCookies = response.headers.getSetCookie?.() ?? [];

    for (const cookie of setCookies) {
      nextResponse.headers.append(
        "set-cookie",
        cookie.replace(/;\s*Domain=[^;]*/i, "").replace(/;\s*Path=[^;]*/i, "") + "; Path=/; SameSite=Lax",
      );
    }

    for (const name of ["accessToken", "refreshToken"]) {
      const token = payload?.data?.[name] ?? payload?.[name];
      if (token) {
        nextResponse.cookies.set(name, token, { httpOnly: true, sameSite: "lax", path: "/" });
      }
    }

    return nextResponse;
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Auth request failed." },
      { status: 500 },
    );
  }
}

export { APP_UUID };
