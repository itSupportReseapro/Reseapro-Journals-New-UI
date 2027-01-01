"use client";

import { useState } from "react";

type DebugEndpoint = "list" | "detail" | "timeline" | "archive" | "inpress";
type AthenaDebugPanelProps = {
  slug?: string;
  endpoint?: DebugEndpoint;
  label?: string;
  focusKey?: string;
};
type DebugResult = {
  endpoint?: string;
  path?: string;
  upstreamStatus?: number;
  upstreamOk?: boolean;
  durationMs?: number;
  requestId?: string | null;
  response?: unknown;
  error?: string;
};

const buttonStyle = {
  border: "1px solid #94a3b8",
  borderRadius: 6,
  background: "#ffffff",
  color: "#0f172a",
  cursor: "pointer",
  fontSize: 12,
  padding: "6px 8px",
};

export default function AthenaDebugPanel({
  slug = "ai-robotics",
  endpoint = "detail",
  label = "Journal detail response",
  focusKey,
}: AthenaDebugPanelProps) {
  const [result, setResult] = useState<DebugResult | null>(null);
  const [loading, setLoading] = useState(false);

  if (process.env.NODE_ENV === "production") return null;

  async function inspect() {
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch(`/api/debug/athena?endpoint=${endpoint}&slug=${encodeURIComponent(slug)}`, {
        cache: "no-store",
      });
      setResult(await response.json());
    } catch (error) {
      setResult({ error: error instanceof Error ? error.message : "Debug request failed." });
    } finally {
      setLoading(false);
    }
  }

  const displayedResult = focusKey && result?.response && typeof result.response === "object" && "data" in result.response
    ? { ...result, response: (result.response as { data?: Record<string, unknown> }).data?.[focusKey] ?? null }
    : result;

  return (
    <aside
      aria-label="Journal developer console"
      style={{
        background: "#f8fafc",
        border: "1px dashed #94a3b8",
        borderRadius: 8,
        margin: "24px auto",
        maxWidth: 1100,
        padding: 12,
      }}
    >
      <strong style={{ color: "#0f172a", display: "block", fontSize: 13, marginBottom: 8 }}>
        Journal developer console
      </strong>
      <button onClick={inspect} style={buttonStyle} type="button">
        Load {label}
      </button>
      <p style={{ color: "#334155", fontSize: 12, margin: "8px 0 0" }}>
        Manually checks the upstream API response for this page; normal page loading is unchanged.
      </p>
      {loading && <p style={{ color: "#334155", fontSize: 12 }}>Checking Athena...</p>}
      {displayedResult && (
        <pre
          style={{
            background: "#0f172a",
            borderRadius: 6,
            color: "#e2e8f0",
            fontFamily: "Consolas, monospace",
            fontSize: 11,
            lineHeight: 1.5,
            margin: "8px 0 0",
            maxHeight: 320,
            overflow: "auto",
            padding: 12,
            whiteSpace: "pre-wrap",
          }}
        >
          {JSON.stringify(displayedResult, null, 2)}
        </pre>
      )}
    </aside>
  );
}
