"use client";

import { useState } from "react";
import { minify, getStats } from "./utils";

export default function CssMinify() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [stats, setStats] = useState<{
    original: number;
    minified: number;
    savings: number;
  } | null>(null);
  const [error, setError] = useState("");

  const handleMinify = () => {
    try {
      const result = minify(input);
      setOutput(result);
      setStats(getStats(input, result));
      setError("");
    } catch {
      setError("Could not minify CSS.");
      setOutput("");
      setStats(null);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Input CSS
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your CSS here..."
          rows={12}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleMinify}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Minify
        </button>
        {stats && (
          <span className="text-xs text-foreground/40 font-mono">
            {stats.original}B → {stats.minified}B ({stats.savings}% reduction)
          </span>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-sm font-mono">{error}</p>
      )}

      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Output
        </label>
        <textarea
          value={output}
          readOnly
          rows={12}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>
    </div>
  );
}
