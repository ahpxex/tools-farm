"use client";

import { useState } from "react";
import { convert } from "./utils";

export default function JsonToTypescript() {
  const [input, setInput] = useState("");
  const [rootName, setRootName] = useState("Root");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleConvert = () => {
    try {
      setError("");
      setOutput(convert(input, rootName || "Root"));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Root Interface Name
        </label>
        <input
          type="text"
          value={rootName}
          onChange={(e) => setRootName(e.target.value)}
          placeholder="Root"
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          JSON Input
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={10}
          placeholder='{"name": "John", "age": 30}'
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <button
        onClick={handleConvert}
        className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
      >
        Convert
      </button>

      {error && <p className="font-mono text-sm text-red-500">{error}</p>}

      {output && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs uppercase tracking-widest text-foreground/40">
              TypeScript Output
            </label>
            <button
              onClick={handleCopy}
              className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
            >
              Copy
            </button>
          </div>
          <textarea
            readOnly
            value={output}
            rows={10}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
      )}
    </div>
  );
}
