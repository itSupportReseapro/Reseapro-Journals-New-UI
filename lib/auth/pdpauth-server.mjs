import "server-only";
import http from "node:http";
import https from "node:https";

const AUTH_API_ENV_KEYS = {
  development: "NEXT_PUBLIC_DEV_AUTH_API",
  test: "NEXT_PUBLIC_TEST_AUTH_API",
  production: "NEXT_PUBLIC_PROD_AUTH_API",
};

export function getPdpauthBase(env = process.env) {
  const configuredEnvironment = String(
    env.NEXT_PUBLIC_PDP_AUTH_ENV || env.NEXT_PUBLIC_ENV || "development"
  ).toLowerCase();
  const environment = {
    dev: "development",
    prod: "production",
  }[configuredEnvironment] || configuredEnvironment;
  const authApiKey = AUTH_API_ENV_KEYS[environment];
  const value = env.PDPAUTH_BASE_URL || (authApiKey ? env[authApiKey] : "");

  if (!value) return null;

  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString().replace(/\/+$/, "");
  } catch {
    return null;
  }
}

export function getJournalsSignupIds(env = process.env) {
  const readId = (name) => {
    const value = env[name];
    return typeof value === "string" && value.trim() ? value.trim() : null;
  };

  return {
    companyId: readId("PDPAUTH_JOURNALS_COMPANY_ID") || "1",
    appId: readId("PDPAUTH_JOURNALS_APP_ID"),
    authorRoleId: readId("PDPAUTH_JOURNALS_AUTHOR_ROLE_ID"),
  };
}

export function requestPdpauth(url, payload) {
  return new Promise((resolve, reject) => {
    const target = new URL(url);
    const transport = target.protocol === "https:" ? https : target.protocol === "http:" ? http : null;

    if (!transport) {
      reject(new TypeError("PDPAUTH URL must use HTTP or HTTPS"));
      return;
    }

    const body = Buffer.from(JSON.stringify(payload));
    const request = transport.request(
      {
        hostname: target.hostname,
        port: target.port || undefined,
        path: `${target.pathname}${target.search}`,
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "Content-Length": body.length,
        },
      },
      (upstream) => {
        const chunks = [];
        let responseSize = 0;

        upstream.on("data", (chunk) => {
          responseSize += chunk.length;
          if (responseSize > 1024 * 1024) {
            request.destroy(new Error("PDPAUTH response exceeded the size limit"));
            return;
          }
          chunks.push(chunk);
        });

        upstream.on("end", () => {
          resolve({
            status: upstream.statusCode || 502,
            headers: upstream.headers,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
        upstream.on("error", reject);
        upstream.on("aborted", () => reject(new Error("PDPAUTH response was interrupted")));
      }
    );

    request.setTimeout(15000, () => {
      request.destroy(new Error("PDPAUTH request timed out"));
    });
    request.on("error", reject);
    request.end(body);
  });
}
