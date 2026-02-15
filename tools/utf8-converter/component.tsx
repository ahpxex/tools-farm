"use client";

import { useState } from "react";
import { toBytes, fromBytes } from "./utils";

const input =
  "w-full border border-foreground/10 bg-transparent p-3 font-mono text-sm focus:border-foreground/40 focus:outline-none rounded-lg placeholder:text-foreground/25";
const primary =
  "bg-foreground text-background text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";
const secondary =
  "border border-foreground/15 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150";
const label = "text-xs uppercase tracking-widest text-foreground/40 mb-2";

export default function Utf8Converter() {
  const [text, setText] = useState("");
  const [hex, setHex] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const handleEncode = () => {
    setHex(toBytes(text));
  };

  const handleDecode = () => {
    setText(fromBytes(hex));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-2">
        <button
          className={mode === "encode" ? primary : secondary}
          onClick={() => setMode("encode")}
        >
          Text to Hex
        </button>
        <button
          className={mode === "decode" ? primary : secondary}
          onClick={() => setMode("decode")}
        >
          Hex to Text
        </button>
      </div>

      {mode === "encode" ? (
        <>
          <div className="flex flex-col">
            <span className={label}>Text Input</span>
            <textarea
              className={input}
              rows={5}
              placeholder="Enter text to convert..."
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setHex(toBytes(e.target.value));
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className={label}>Hex Bytes</span>
            <textarea
              className={input}
              rows={5}
              readOnly
              value={hex}
              placeholder="Hex output will appear here..."
            />
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col">
            <span className={label}>Hex Bytes</span>
            <textarea
              className={input}
              rows={5}
              placeholder="Enter hex bytes (e.g. 48 65 6c 6c 6f)..."
              value={hex}
              onChange={(e) => {
                setHex(e.target.value);
                setText(fromBytes(e.target.value));
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className={label}>Decoded Text</span>
            <textarea
              className={input}
              rows={5}
              readOnly
              value={text}
              placeholder="Decoded text will appear here..."
            />
          </div>
        </>
      )}
    </div>
  );
}
