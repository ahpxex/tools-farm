"use client";

import { useState } from "react";
import { beautify, minify } from "./utils";

export default function JsMinify() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleBeautify = () => {
    try {
      setOutput(beautify(input));
      setError("");
    } catch {
      setError("Could not beautify JavaScript.");
      setOutput("");
    }
  };

  const handleMinify = () => {
    try {
      setOutput(minify(input));
      setError("");
    } catch {
      setError("Could not minify JavaScript.");
      setOutput("");
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Input JavaScript
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your JavaScript here..."
          rows={12}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleBeautify}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Beautify
        </button>
        <button
          onClick={handleMinify}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Minify
        </button>
      </div>

      {error && (
        <p className="text-red-500 text-sm font-mono">{error}</p>
      )}

      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2">
          Output
        </label>
        <textarea
          value={output}
          readOnly
          rows={12}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>
    </div>
  );
}
