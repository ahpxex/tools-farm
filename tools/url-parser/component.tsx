"use client";

import { useState } from "react";
import { parse } from "./utils";

export default function UrlParserTool() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<{
    protocol: string;
    host: string;
    port: string;
    pathname: string;
    search: string;
    hash: string;
    params: Record<string, string>;
  } | null>(null);
  const [error, setError] = useState("");

  function handleParse() {
    setError("");
    const parsed = parse(url);
    if (parsed) {
      setResult(parsed);
    } else {
      setResult(null);
      setError("Invalid URL. Make sure to include the protocol (e.g., https://).");
    }
  }

  function handleClear() {
    setUrl("");
    setResult(null);
    setError("");
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          URL
        </label>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com:8080/path?key=value#section"
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleParse}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Parse
        </button>
        <button
          onClick={handleClear}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Clear
        </button>
      </div>

      {error && <p className="text-sm text-red-500 font-mono">{error}</p>}

      {result && (
        <div className="flex flex-col gap-3">
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
            Parsed Components
          </label>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <Row label="Protocol" value={result.protocol} />
            <Row label="Host" value={result.host} />
            <Row label="Port" value={result.port || "(default)"} />
            <Row label="Pathname" value={result.pathname} />
            <Row label="Search" value={result.search || "(none)"} />
            <Row label="Hash" value={result.hash || "(none)"} />
          </div>

          {Object.keys(result.params).length > 0 && (
            <div className="flex flex-col gap-2 mt-2">
              <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
                Query Parameters
              </label>
              <div className="flex flex-col gap-1 font-mono text-sm">
                {Object.entries(result.params).map(([key, value]) => (
                  <Row key={key} label={key} value={value} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="text-foreground/40 min-w-[100px]">{label}</span>
      <span>{value}</span>
    </div>
  );
}
