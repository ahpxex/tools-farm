"use client";

import { useState } from "react";
import { encode, decode } from "./utils";

export default function UrlEncodeTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  function handleEncode() {
    setError("");
    try {
      setOutput(encode(input));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Encoding failed.");
    }
  }

  function handleDecode() {
    setError("");
    try {
      setOutput(decode(input));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Decoding failed.");
    }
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
          placeholder="Enter text or URL-encoded string..."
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

      {error && (
        <p className="text-sm text-red-500 font-mono">{error}</p>
      )}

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
