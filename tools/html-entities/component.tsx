"use client";

import { useState } from "react";
import { encode, decode } from "./utils";

export default function HtmlEntitiesTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  function handleEncode() {
    setOutput(encode(input));
  }

  function handleDecode() {
    setOutput(decode(input));
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Input
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text or HTML entities..."
          rows={6}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleEncode}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Encode
        </button>
        <button
          onClick={handleDecode}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Decode
        </button>
      </div>

      <div className="flex flex-col">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Output
        </label>
        <textarea
          value={output}
          readOnly
          rows={6}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>
    </div>
  );
}
