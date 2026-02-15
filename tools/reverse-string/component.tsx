"use client";

import { useState } from "react";
import { reverseChars, reverseWords, reverseLines } from "./utils";

const textarea =
  "w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25";
const label = "text-xs uppercase tracking-widest text-foreground/40 mb-2";
const primary =
  "bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";
const secondary =
  "border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";

type Mode = "chars" | "words" | "lines";

const MODES: { key: Mode; label: string }[] = [
  { key: "chars", label: "Characters" },
  { key: "words", label: "Words" },
  { key: "lines", label: "Lines" },
];

const reverseFns: Record<Mode, (s: string) => string> = {
  chars: reverseChars,
  words: reverseWords,
  lines: reverseLines,
};

export default function ReverseString() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<Mode>("chars");

  const output = text ? reverseFns[mode](text) : "";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <span className={label}>Reverse Mode</span>
        <div className="flex gap-2">
          {MODES.map((m) => (
            <button
              key={m.key}
              className={mode === m.key ? primary : secondary}
              onClick={() => setMode(m.key)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col">
        <span className={label}>Input</span>
        <textarea
          className={textarea}
          rows={6}
          placeholder="Enter text to reverse..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className="flex flex-col">
        <span className={label}>Output</span>
        <textarea
          className={textarea}
          rows={6}
          readOnly
          value={output}
          placeholder="Reversed text will appear here..."
        />
      </div>
    </div>
  );
}
