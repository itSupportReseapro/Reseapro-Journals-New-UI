const TOKEN_COOKIE_NAMES = new Set(["accessToken", "refreshToken"]);

export function getSetCookieHeaders(headers) {
  if (typeof headers?.getSetCookie === "function") {
    return headers.getSetCookie();
  }

  const value = typeof headers?.get === "function"
    ? headers.get("set-cookie")
    : headers?.["set-cookie"];

  if (Array.isArray(value)) return value;
  return typeof value === "string" && value ? [value] : [];
}

function isSecureRequest(request) {
  const forwardedProtocol = request.headers.get("x-forwarded-proto");
  const protocol = forwardedProtocol?.split(",")[0]?.trim() || new URL(request.url).protocol;
  return protocol.replace(/:$/, "").toLowerCase() === "https";
}

export function rewriteAuthCookie(cookie, secure) {
  const [cookiePair, ...attributes] = String(cookie).split(";");
  const pair = cookiePair?.trim();
  const separator = pair?.indexOf("=") ?? -1;

  if (!pair || separator < 1) {
    throw new TypeError("PDPAUTH returned an invalid Set-Cookie header");
  }

  const name = pair.slice(0, separator).trim();
  const retainedAttributes = attributes
    .map((attribute) => attribute.trim())
    .filter((attribute) => !/^(?:domain|path|samesite|secure)(?:=|$)/i.test(attribute));

  if (
    TOKEN_COOKIE_NAMES.has(name) &&
    !retainedAttributes.some((attribute) => /^httponly$/i.test(attribute))
  ) {
    retainedAttributes.push("HttpOnly");
  }

  retainedAttributes.push("Path=/", "SameSite=Lax");
  if (secure) retainedAttributes.push("Secure");

  return [pair, ...retainedAttributes].join("; ");
}

export function forwardAuthCookies(request, upstreamHeaders, response) {
  const secure = isSecureRequest(request);
  for (const cookie of getSetCookieHeaders(upstreamHeaders)) {
    response.headers.append("Set-Cookie", rewriteAuthCookie(cookie, secure));
  }
  return response;
}

export function setAuthTokenCookies(request, body, upstreamHeaders, response) {
  const payload = body?.data && typeof body.data === "object" ? body.data : body;
  const upstreamCookieNames = new Set(
    getSetCookieHeaders(upstreamHeaders).map((cookie) => {
      const pair = cookie.split(";", 1)[0] || "";
      return pair.slice(0, pair.indexOf("=")).trim();
    })
  );
  const secure = isSecureRequest(request);

  for (const name of TOKEN_COOKIE_NAMES) {
    if (upstreamCookieNames.has(name)) continue;

    const token = payload?.[name];
    if (typeof token !== "string" || !token) continue;

    const secureAttribute = secure ? "; Secure" : "";
    response.headers.append(
      "Set-Cookie",
      `${name}=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax${secureAttribute}`
    );
  }

  return response;
}

export function publicAuthResponse(body, status) {
  const messageValue = body?.message ?? body?.data?.message;
  const message = typeof messageValue === "string" ? messageValue.trim().slice(0, 400) : "";

  return {
    ok: status >= 200 && status < 300,
    message: message || (status >= 500
      ? "Authentication is temporarily unavailable."
      : status >= 400
        ? "The authentication request could not be completed."
        : ""),
  };
}
