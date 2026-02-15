"use client";

import { useState } from "react";
import { generate } from "./utils";

export default function PlaceholderImage() {
  const [width, setWidth] = useState(400);
  const [height, setHeight] = useState(300);
  const [bg, setBg] = useState("#6b7280");
  const [text, setText] = useState("");
  const [dataUrl, setDataUrl] = useState("");

  const handleGenerate = () => {
    setDataUrl(generate(width, height, bg, text));
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Width
          </label>
          <input
            type="number"
            value={width}
            min={1}
            max={2000}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Height
          </label>
          <input
            type="number"
            value={height}
            min={1}
            max={2000}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Background Color
          </label>
          <div className="flex gap-2">
            <input
              type="color"
              value={bg}
              onChange={(e) => setBg(e.target.value)}
              className="h-[42px] w-[42px] rounded-lg border border-foreground/10 bg-transparent cursor-pointer"
            />
            <input
              type="text"
              value={bg}
              onChange={(e) => setBg(e.target.value)}
              className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
            />
          </div>
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-foreground/40 mb-2 block">
            Text (optional)
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Default: WxH"
            className="w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25"
          />
        </div>
      </div>

      <button
        onClick={handleGenerate}
        className="bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150"
      >
        Generate Image
      </button>

      {dataUrl && (
        <div className="flex justify-center">
          <img
            src={dataUrl}
            alt="Placeholder"
            className="border border-foreground/10 rounded-lg max-w-full"
          />
        </div>
      )}
    </div>
  );
}
