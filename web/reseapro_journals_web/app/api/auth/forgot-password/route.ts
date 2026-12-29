import { proxyAuthRequest } from "@/lib/auth/proxy";
import { NextResponse } from "next/server";
import { APP_UUID } from "@/lib/auth/config";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: { email?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Send a valid email address." }, { status: 400 });
  }

  if (!APP_UUID) {
    return NextResponse.json({ message: "Auth API is not configured." }, { status: 500 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email) {
    return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  return proxyAuthRequest(
    new Request(request.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ app_uuid: APP_UUID, email }),
    }),
    "/auth/forgot-password",
  );
}
