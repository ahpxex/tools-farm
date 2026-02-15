"use client";

import { useState } from "react";
import { encode, decode } from "./utils";

export default function MorseCode() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  function handleEncode() {
    setOutput(encode(input));
  }

  function handleDecode() {
    setOutput(decode(input));
  }

  function handleClear() {
    setInput("");
    setOutput("");
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Input
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text or Morse code..."
          rows={6}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleEncode}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Encode to Morse
        </button>
        <button
          onClick={handleDecode}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Decode from Morse
        </button>
        <button
          onClick={handleClear}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Clear
        </button>
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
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
