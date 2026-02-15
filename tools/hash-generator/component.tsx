"use client";

import { useState } from "react";
import { hash } from "./utils";

const ALGORITHMS = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"];

export default function HashGenerator() {
  const [input, setInput] = useState("");
  const [algorithm, setAlgorithm] = useState("SHA-256");
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  const handleHash = async () => {
    if (!input) return;
    const h = await hash(input, algorithm);
    setResult(h);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Input
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to hash..."
          rows={4}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Algorithm
        </label>
        <select
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value)}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg"
        >
          {ALGORITHMS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleHash}
          disabled={!input}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150 disabled:opacity-30"
        >
          Generate Hash
        </button>
        <button
          onClick={handleCopy}
          disabled={!result}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150 disabled:opacity-30"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {result && (
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Result
          </label>
          <input
            type="text"
            readOnly
            value={result}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
      )}
    </div>
  );
}
