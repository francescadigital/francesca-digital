"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function BotanicalPrint() {
  const [pixel, setPixel] = useState(false);
  const [ready, setReady] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  return (
    <div className="print" data-pixel={ready ? pixel : undefined}>
      <div
        className="hero-art"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse" || !ready || pixel) return;
          const box = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            "--x",
            `${event.clientX - box.x}px`,
          );
          event.currentTarget.style.setProperty(
            "--y",
            `${event.clientY - box.y}px`,
          );
        }}
      >
        <Image
          src="/brand/poppies.webp"
          alt=""
          unoptimized
          preload
          width={960}
          height={1120}
          onLoad={(e) => {
            const layer = canvas.current;
            const ctx = layer?.getContext("2d");
            if (!layer || !ctx) return;
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(e.currentTarget, 0, 0, layer.width, layer.height);
            setReady(true);
          }}
        />
        <canvas aria-hidden="true" width={84} height={98} ref={canvas} />
      </div>
      {ready && (
        <button
          type="button"
          className="pixel-control"
          aria-pressed={pixel}
          aria-label="Pixel view"
          onClick={() => setPixel(!pixel)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 -1 15 15"
            width="15"
            height="15"
            fill="currentColor"
          >
            <path d="M0 0h4v4H0zm5 0h4v4H5zm5 5h4v4h-4zM5 10h4v4H5zM0 5h4v4H0zm5 0h4v4H5zM0 10h4v4H0zM10 10h4v4h-4zM11 -1h3v3h-3z" />
          </svg>
          Pixel view
        </button>
      )}
    </div>
  );
}
