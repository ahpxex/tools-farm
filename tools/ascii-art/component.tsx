"use client";

import { useState } from "react";
import { toAsciiArt } from "./utils";

const input =
  "w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25";
const label = "text-xs uppercase tracking-widest text-foreground/40 mb-2";
const primary =
  "bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";

export default function AsciiArt() {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");

  const handleGenerate = () => {
    setOutput(toAsciiArt(text));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <span className={label}>Text Input</span>
        <input
          type="text"
          className={input}
          placeholder="Enter text (A-Z, 0-9)..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setOutput(toAsciiArt(e.target.value));
          }}
        />
      </div>

      <div className="flex flex-col">
        <span className={label}>ASCII Art Output</span>
        <pre className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm rounded-lg overflow-x-auto whitespace-pre">
          {output || "Output will appear here..."}
        </pre>
      </div>
    </div>
  );
}
