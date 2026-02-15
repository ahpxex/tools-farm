"use client";

import { useState } from "react";
import { rot13 } from "./utils";

export default function ROT13() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  function handleApply() {
    setOutput(rot13(input));
  }

  function handleClear() {
    setInput("");
    setOutput("");
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Input
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to transform..."
          rows={6}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleApply}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Apply ROT13
        </button>
        <button
          onClick={handleClear}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Clear
        </button>
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Output
        </label>
        <textarea
          value={output}
          readOnly
          rows={6}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>
    </div>
  );
}
