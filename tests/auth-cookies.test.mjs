import assert from "node:assert/strict";
import test from "node:test";
import {
  forwardAuthCookies,
  publicAuthResponse,
  setAuthTokenCookies,
} from "../lib/auth/cookies.mjs";

test("upstream auth cookies are rewritten for this origin and remain HttpOnly", () => {
  const request = new Request("https://journals.example/api/auth/login");
  const response = new Response(null, { headers: new Headers() });
  const upstreamHeaders = new Headers();
  upstreamHeaders.append(
    "Set-Cookie",
    "accessToken=access; Domain=pdp.auth.reseapro.com; Path=/auth; Secure; SameSite=None"
  );
  upstreamHeaders.append(
    "Set-Cookie",
    "refreshToken=refresh; Domain=pdp.auth.reseapro.com; Path=/auth; HttpOnly; Secure; SameSite=None"
  );

  forwardAuthCookies(request, upstreamHeaders, response);

  const cookies = response.headers.getSetCookie();
  assert.equal(cookies.length, 2);
  for (const cookie of cookies) {
    assert.match(cookie, /Path=\//);
    assert.match(cookie, /HttpOnly/i);
    assert.match(cookie, /Secure/i);
    assert.match(cookie, /SameSite=Lax/i);
    assert.doesNotMatch(cookie, /Domain=|Path=\/auth|SameSite=None/i);
  }
});

test("local auth cookies omit Secure but retain HttpOnly", () => {
  const request = new Request("http://localhost:3000/api/auth/login");
  const response = new Response(null, { headers: new Headers() });
  const upstreamHeaders = new Headers({
    "Set-Cookie": "accessToken=access; Secure; Path=/auth",
  });

  forwardAuthCookies(request, upstreamHeaders, response);

  const cookie = response.headers.getSetCookie()[0];
  assert.doesNotMatch(cookie, /;\s*Secure/i);
  assert.match(cookie, /;\s*HttpOnly/i);
});

test("token JSON fallback sets HttpOnly cookies without returning tokens", () => {
  const request = new Request("https://journals.example/api/auth/login");
  const response = new Response(null, { headers: new Headers() });
  const body = {
    message: "Signed in",
    data: { accessToken: "secret-access", refreshToken: "secret-refresh" },
  };

  setAuthTokenCookies(request, body, new Headers(), response);

  const cookies = response.headers.getSetCookie();
  assert.equal(cookies.length, 2);
  assert.ok(cookies.every((cookie) => /HttpOnly/.test(cookie) && /Secure/.test(cookie)));

  const publicBody = publicAuthResponse(body, 200);
  assert.deepEqual(publicBody, { ok: true, message: "Signed in" });
  assert.doesNotMatch(JSON.stringify(publicBody), /secret-access|secret-refresh/);
});
