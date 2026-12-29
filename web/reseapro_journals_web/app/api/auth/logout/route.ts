import { NextRequest, NextResponse } from "next/server";
import { AUTH_BASE } from "@/lib/auth/config";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  if (AUTH_BASE) {
    try {
      await fetch(`${AUTH_BASE}/auth/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify(refreshToken ? { refreshToken } : {}),
        cache: "no-store",
      });
    } catch {
      // Local logout must still complete when the auth service is unavailable.
    }
  }

  const response = NextResponse.json({ ok: true, message: "Signed out" }, { status: 200 });
  for (const name of ["accessToken", "refreshToken"]) {
    response.cookies.set(name, "", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      expires: new Date(0),
    });
  }
  return response;
}
