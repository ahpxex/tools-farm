"use client";

import { useState } from "react";
import { analyze } from "./utils";

const textarea =
  "w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25";
const label = "text-xs uppercase tracking-widest text-foreground/40 mb-2";

export default function WordCounter() {
  const [text, setText] = useState("");

  const stats = analyze(text);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <span className={label}>Text Input</span>
        <textarea
          className={textarea}
          rows={10}
          placeholder="Start typing or paste text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-5 gap-4">
        {[
          { label: "Words", value: stats.words },
          { label: "Characters", value: stats.characters },
          { label: "Sentences", value: stats.sentences },
          { label: "Paragraphs", value: stats.paragraphs },
          { label: "Reading Time", value: stats.readingTime },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center border border-foreground/10 rounded-lg p-4"
          >
            <span className="text-2xl font-mono">{stat.value}</span>
            <span className="text-xs uppercase tracking-widest text-foreground/40 mt-1">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
