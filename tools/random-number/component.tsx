"use client";

import { useState } from "react";
import { generate } from "./utils";

export default function RandomNumber() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(1);
  const [results, setResults] = useState<number[]>([]);

  const handleGenerate = () => {
    setResults(generate(min, max, count));
  };

  const handleCopy = async () => {
    if (results.length === 0) return;
    await navigator.clipboard.writeText(results.join(", "));
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Min
          </label>
          <input
            type="number"
            value={min}
            onChange={(e) => setMin(Number(e.target.value))}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Max
          </label>
          <input
            type="number"
            value={max}
            onChange={(e) => setMax(Number(e.target.value))}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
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
          Copy
        </button>
      </div>

      {results.length > 0 && (
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Results
          </label>
          <div className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm rounded-lg">
            {results.join(", ")}
          </div>
        </div>
      )}
    </div>
  );
}
