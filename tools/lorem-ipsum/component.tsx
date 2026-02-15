"use client";

import { useState } from "react";
import { generate } from "./utils";

const input =
  "w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25";
const label = "text-xs uppercase tracking-widest text-foreground/40 mb-2";
const primary =
  "bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";
const secondary =
  "border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";

export default function LoremIpsum() {
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState("");

  const handleGenerate = () => {
    setOutput(generate(count));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end gap-4">
        <div className="flex flex-col">
          <span className={label}>Paragraphs</span>
          <input
            type="number"
            className={input + " w-32"}
            min={1}
            max={50}
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value) || 1)}
          />
        </div>
        <button className={primary} onClick={handleGenerate}>
          Generate
        </button>
        {output && (
          <button className={secondary} onClick={handleCopy}>
            Copy
          </button>
        )}
      </div>

      <div className="flex flex-col">
        <span className={label}>Output</span>
        <textarea
          className={input}
          rows={14}
          readOnly
          value={output}
          placeholder="Generated text will appear here..."
        />
      </div>
    </div>
  );
}
