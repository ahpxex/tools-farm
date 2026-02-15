"use client";

import { useState } from "react";
import { convert } from "./utils";

export default function HtmlToMarkdown() {
  const [input, setInput] = useState("");

  const output = input ? convert(input) : "";

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          HTML Input
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={10}
          placeholder="<h1>Hello World</h1>"
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      {output && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs uppercase tracking-widest text-foreground/40">
              Markdown Output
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
