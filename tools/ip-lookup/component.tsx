"use client";

import { useState } from "react";
import { analyze } from "./utils";

export default function IpLookupTool() {
  const [ip, setIp] = useState("");
  const [result, setResult] = useState<{
    version: string;
    binary: string;
    isPrivate: boolean;
    isLoopback: boolean;
    isMulticast: boolean;
  } | null>(null);
  const [error, setError] = useState("");

  function handleAnalyze() {
    setError("");
    const analysis = analyze(ip);
    if (analysis) {
      setResult(analysis);
    } else {
      setResult(null);
      setError("Invalid IP address. Enter a valid IPv4 or IPv6 address.");
    }
  }

  function handleClear() {
    setIp("");
    setResult(null);
    setError("");
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          IP Address
        </label>
        <input
          type="text"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          placeholder="192.168.1.1 or ::1"
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleAnalyze}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Analyze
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
            Analysis
          </label>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <Row label="Version" value={result.version} />
            <Row label="Binary" value={result.binary} />
            <Row label="Private" value={result.isPrivate ? "Yes" : "No"} />
            <Row label="Loopback" value={result.isLoopback ? "Yes" : "No"} />
            <Row label="Multicast" value={result.isMulticast ? "Yes" : "No"} />
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="text-foreground/40 min-w-[100px]">{label}</span>
      <span className="break-all">{value}</span>
    </div>
  );
}
