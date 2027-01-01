import { NextResponse } from "next/server";

const endpointPaths: Record<string, (slug: string) => string> = {
  list: () => "/journals?limit=100&offset=0&sort=name&order=asc",
  detail: (slug) => `/journals/${encodeURIComponent(slug)}`,
  timeline: (slug) => `/journals/${encodeURIComponent(slug)}/publication-timeline`,
  archive: (slug) => `/journals/${encodeURIComponent(slug)}/archive?limit=20&offset=0`,
  inpress: (slug) => `/journals/${encodeURIComponent(slug)}/articles-in-press?limit=20&offset=0`,
};

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  const url = new URL(request.url);
  const endpoint = url.searchParams.get("endpoint") ?? "detail";
  const slug = url.searchParams.get("slug") ?? "ai-robotics";
  const getPath = endpointPaths[endpoint];
  const baseUrl = process.env.NEXT_PUBLIC_JOURNAL_BASE_URL?.trim().replace(/\/$/, "");
  const websiteKey = process.env.NEXT_PUBLIC_JOURNAL_WEBSITE_KEY?.trim().toLowerCase();

  if (!getPath || !baseUrl || !websiteKey) {
    return NextResponse.json({ message: "Invalid debug API configuration or endpoint." }, { status: 400 });
  }

  const path = `/api/v1/public/${websiteKey}${getPath(slug)}`;
  const startedAt = performance.now();

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    const responseText = await response.text();
    let responseBody: unknown = responseText;
    try {
      responseBody = responseText ? JSON.parse(responseText) : null;
    } catch {
      // Keep non-JSON upstream responses visible as text.
    }

    return NextResponse.json(
      {
        endpoint,
        path,
        upstreamStatus: response.status,
        upstreamOk: response.ok,
        durationMs: Math.round(performance.now() - startedAt),
        requestId: response.headers.get("x-request-id"),
        response: responseBody,
      },
      { status: response.ok ? 200 : 502 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        endpoint,
        path,
        upstreamStatus: 0,
        upstreamOk: false,
        durationMs: Math.round(performance.now() - startedAt),
        error: error instanceof Error ? error.message : "Unable to reach Athena.",
      },
      { status: 502 },
    );
  }
}
