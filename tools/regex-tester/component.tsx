"use client";

import { useState } from "react";
import { testRegex } from "./utils";

export default function RegexTester() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [input, setInput] = useState("");

  const result = testRegex(pattern, flags, input);

  const highlightedText = () => {
    if (!input || result.matches.length === 0) return input;

    const parts: Array<{ text: string; highlighted: boolean }> = [];
    let lastIndex = 0;

    for (const m of result.matches) {
      if (m.index > lastIndex) {
        parts.push({ text: input.slice(lastIndex, m.index), highlighted: false });
      }
      parts.push({ text: m.match, highlighted: true });
      lastIndex = m.index + m.match.length;
    }

    if (lastIndex < input.length) {
      parts.push({ text: input.slice(lastIndex), highlighted: false });
    }

    return parts;
  };

  const parts = highlightedText();

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <div className="flex-1">
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Pattern
          </label>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="Enter regex pattern..."
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
        <div className="w-24">
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Flags
          </label>
          <input
            type="text"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            placeholder="g"
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Test String
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter test string..."
          rows={4}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      {result.error && (
        <div className="text-red-500 text-sm font-mono">{result.error}</div>
      )}

      {input && !result.error && (
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Highlighted Output
          </label>
          <div className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm rounded-lg whitespace-pre-wrap break-all">
            {Array.isArray(parts)
              ? parts.map((p, i) =>
                  p.highlighted ? (
                    <mark key={i} className="bg-yellow-300/40 text-inherit rounded px-0.5">
                      {p.text}
                    </mark>
                  ) : (
                    <span key={i}>{p.text}</span>
                  )
                )
              : parts}
          </div>
        </div>
      )}

      {result.matches.length > 0 && (
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Matches ({result.matches.length})
          </label>
          <div className="space-y-1">
            {result.matches.map((m, i) => (
              <div
                key={i}
                className="border border-foreground/10 p-2 rounded-lg font-mono text-sm"
              >
                <span className="text-foreground/40">#{i + 1}</span>{" "}
                <span>&quot;{m.match}&quot;</span>{" "}
                <span className="text-foreground/40">at index {m.index}</span>
                {m.groups.length > 0 && (
                  <span className="text-foreground/40">
                    {" "}
                    groups: [{m.groups.map((g) => `"${g}"`).join(", ")}]
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
