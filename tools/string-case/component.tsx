"use client";

import { useState } from "react";
import { toCase } from "./utils";

const input =
  "w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25";
const label = "text-xs uppercase tracking-widest text-foreground/40 mb-2";
const primary =
  "bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";
const secondary =
  "border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";

const CASES = [
  { key: "camel", label: "camelCase" },
  { key: "pascal", label: "PascalCase" },
  { key: "snake", label: "snake_case" },
  { key: "kebab", label: "kebab-case" },
  { key: "constant", label: "CONSTANT_CASE" },
  { key: "title", label: "Title Case" },
] as const;

export default function StringCase() {
  const [text, setText] = useState("");
  const [targetCase, setTargetCase] = useState("camel");

  const output = text ? toCase(text, targetCase) : "";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <span className={label}>Input</span>
        <input
          type="text"
          className={input}
          placeholder="Enter text (e.g. my variable name, myVariableName)..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className="flex flex-col">
        <span className={label}>Target Case</span>
        <div className="flex flex-wrap gap-2">
          {CASES.map((c) => (
            <button
              key={c.key}
              className={targetCase === c.key ? primary : secondary}
              onClick={() => setTargetCase(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col">
        <span className={label}>Output</span>
        <input
          type="text"
          className={input}
          readOnly
          value={output}
          placeholder="Converted text will appear here..."
        />
      </div>
    </div>
  );
}
