import { NextResponse } from "next/server";
import { forwardAuthCookies, publicAuthResponse, setAuthTokenCookies } from "@/lib/auth/cookies.mjs";
import { getPdpauthBase, requestPdpauth } from "@/lib/auth/pdpauth-server.mjs";

function jsonResponse(body, status) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ message: "Send a valid JSON request." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonResponse({ message: "Send a valid JSON request." }, 400);
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || email.length > 254 || !password || password.length > 256) {
    return jsonResponse({ message: "Enter a valid email address and password." }, 400);
  }

  const authBase = getPdpauthBase();
  if (!authBase) {
    console.error("[auth] PDPAUTH base URL is not configured for this environment.");
    return jsonResponse({ message: "Sign-in is temporarily unavailable." }, 503);
  }

  let upstream;
  try {
    upstream = await requestPdpauth(new URL("auth/login", `${authBase}/`), { email, password });
  } catch (error) {
    console.error("[auth] PDPAUTH login request failed.", {
      name: error?.name,
      code: error?.code,
    });
    return jsonResponse({ message: "Sign-in is temporarily unavailable." }, 502);
  }

  let data = {};
  if (upstream.body) {
    try {
      data = JSON.parse(upstream.body);
    } catch {
      return jsonResponse({ message: "The authentication service returned an invalid response." }, 502);
    }
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return jsonResponse({ message: "The authentication service returned an invalid response." }, 502);
  }

  const status = upstream.status === 204
    ? 200
    : upstream.status >= 200 && upstream.status < 300
      ? upstream.status
      : upstream.status >= 400 && upstream.status <= 599
        ? upstream.status
        : 502;
  const response = jsonResponse(publicAuthResponse(data, status), status);

  if (status >= 200 && status < 300) {
    setAuthTokenCookies(request, data, upstream.headers, response);
    forwardAuthCookies(request, upstream.headers, response);
  }

  return response;
}
