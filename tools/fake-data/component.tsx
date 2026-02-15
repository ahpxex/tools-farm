"use client";

import { useState } from "react";
import { generate, DATA_TYPES } from "./utils";

export default function FakeData() {
  const [type, setType] = useState("name");
  const [count, setCount] = useState(5);
  const [results, setResults] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    setResults(generate(type, count));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (results.length === 0) return;
    await navigator.clipboard.writeText(results.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg"
          >
            {DATA_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Count
          </label>
          <input
            type="number"
            value={count}
            min={1}
            max={100}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleGenerate}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Generate
        </button>
        <button
          onClick={handleCopy}
          disabled={results.length === 0}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150 disabled:opacity-30"
        >
          {copied ? "Copied" : "Copy All"}
        </button>
      </div>

      {results.length > 0 && (
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Results
          </label>
          <div className="space-y-1">
            {results.map((r, i) => (
              <div
                key={i}
                className="border border-foreground/10 bg-transparent p-2 font-mono text-sm rounded-lg"
              >
                {r}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
