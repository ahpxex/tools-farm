"use client";

import { useState } from "react";
import { generate } from "./utils";

export default function QrCode() {
  const [input, setInput] = useState("");
  const [dataUrl, setDataUrl] = useState("");

  const handleGenerate = async () => {
    if (!input) return;
    const url = await generate(input);
    setDataUrl(url);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Text or URL
        </label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text or URL..."
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      </div>

      <button
        onClick={handleGenerate}
        disabled={!input}
        className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150 disabled:opacity-30"
      >
        Generate QR Code
      </button>

      {dataUrl && (
        <div className="flex justify-center">
          <img
            src={dataUrl}
            alt="Generated QR code"
            className="border border-foreground/10 rounded-lg"
            width={256}
            height={256}
          />
        </div>
      )}
    </div>
  );
}
