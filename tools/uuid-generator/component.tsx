"use client";

import { useState } from "react";
import { generate } from "./utils";

export default function UuidGenerator() {
  const [uuid, setUuid] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    setUuid(generate());
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!uuid) return;
    await navigator.clipboard.writeText(uuid);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={handleGenerate}
          className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          Generate UUID
        </button>
        <button
          onClick={handleCopy}
          disabled={!uuid}
          className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150 disabled:opacity-30"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {uuid && (
        <input
          type="text"
          readOnly
          value={uuid}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
        />
      )}
    </div>
  );
}
