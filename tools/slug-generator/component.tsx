"use client";

import { useState } from "react";
import { generateSlug } from "./utils";

const input =
  "w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25";
const label = "text-xs uppercase tracking-widest text-foreground/40 mb-2";
const primary =
  "bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";
const secondary =
  "border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";

const SEPARATORS = [
  { key: "-", label: "Hyphen (-)" },
  { key: "_", label: "Underscore (_)" },
  { key: ".", label: "Dot (.)" },
] as const;

export default function SlugGenerator() {
  const [text, setText] = useState("");
  const [separator, setSeparator] = useState("-");

  const slug = generateSlug(text, separator);

  const handleCopy = () => {
    navigator.clipboard.writeText(slug);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <span className={label}>Input Text</span>
        <input
          type="text"
          className={input}
          placeholder="Enter text to slugify..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className="flex flex-col">
        <span className={label}>Separator</span>
        <div className="flex gap-2">
          {SEPARATORS.map((s) => (
            <button
              key={s.key}
              className={separator === s.key ? primary : secondary}
              onClick={() => setSeparator(s.key)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <span className={label + " mb-0"}>Generated Slug</span>
          {slug && (
            <button className={secondary} onClick={handleCopy}>
              Copy
            </button>
          )}
        </div>
        <input
          type="text"
          className={input}
          readOnly
          value={slug}
          placeholder="Slug will appear here..."
        />
      </div>
    </div>
  );
}
