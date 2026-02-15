"use client";

import { useState } from "react";
import { computeDiff } from "./utils";

const textarea =
  "w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25";
const label = "text-xs uppercase tracking-widest text-foreground/40 mb-2";
const primary =
  "bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";

export default function TextDiff() {
  const [textA, setTextA] = useState("");
  const [textB, setTextB] = useState("");
  const [diff, setDiff] = useState<
    Array<{ value: string; added?: boolean; removed?: boolean }>
  >([]);

  const handleCompare = () => {
    setDiff(computeDiff(textA, textB));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col">
          <span className={label}>Original</span>
          <textarea
            className={textarea}
            rows={10}
            placeholder="Enter original text..."
            value={textA}
            onChange={(e) => setTextA(e.target.value)}
          />
        </div>
        <div className="flex flex-col">
          <span className={label}>Modified</span>
          <textarea
            className={textarea}
            rows={10}
            placeholder="Enter modified text..."
            value={textB}
            onChange={(e) => setTextB(e.target.value)}
          />
        </div>
      </div>

      <button className={primary + " self-start"} onClick={handleCompare}>
        Compare
      </button>

      {diff.length > 0 && (
        <div className="flex flex-col">
          <span className={label}>Diff Result</span>
          <div className="w-full border border-foreground/10 rounded-lg p-3 font-mono text-sm whitespace-pre-wrap">
            {diff.map((part, i) => (
              <span
                key={i}
                className={
                  part.added
                    ? "bg-green-500/20 text-green-400"
                    : part.removed
                      ? "bg-red-500/20 text-red-400 line-through"
                      : ""
                }
              >
                {part.value}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
