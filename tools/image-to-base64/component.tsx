"use client";

import { useState } from "react";
import { fileToBase64 } from "./utils";

export default function ImageToBase64() {
  const [base64, setBase64] = useState("");
  const [preview, setPreview] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const result = await fileToBase64(file);
    setBase64(result);
    setPreview(result);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(base64);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
          Select Image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg"
        />
      </div>

      {preview && (
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Preview
          </label>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="Preview"
            className="max-h-48 rounded-lg border border-foreground/10"
          />
        </div>
      )}

      {base64 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs uppercase tracking-widest text-foreground/40">
              Base64 Output
            </label>
            <button
              onClick={handleCopy}
              className="border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
            >
              Copy
            </button>
          </div>
          <textarea
            readOnly
            value={base64}
            rows={8}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
      )}
    </div>
  );
}
