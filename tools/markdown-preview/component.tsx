"use client";

import { useState } from "react";
import { render } from "./utils";

export default function MarkdownPreview() {
  const [input, setInput] = useState("");

  const html = input ? render(input) : "";

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Markdown Input
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your Markdown here..."
          rows={20}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Preview
        </label>
        <div
          className="w-full border border-foreground/10 rounded-lg p-3 text-sm min-h-[20rem] prose prose-sm prose-neutral dark:prose-invert max-w-none overflow-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}
