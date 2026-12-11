"use client";

import React, { useEffect, useRef, useState } from "react";
import type { MilestoneData } from "@/types/milestone";
import { POSTER_DIMENSIONS, PosterCanvas } from "@/components/PosterCanvas";

interface ScaledPosterPreviewProps {
  data: MilestoneData;
  maxHeight?: number;
}

/**
 * Merender PosterCanvas secara responsif agar pas di layar HP maupun desktop
 * tanpa mengubah ukuran logis 540x540 atau 540x960.
 */
export function ScaledPosterPreview({
  data,
  maxHeight = 620,
}: ScaledPosterPreviewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { width, height } = POSTER_DIMENSIONS[data.ratio];
  const [scale, setScale] = useState<number>(0.65);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const availableWidth = el.clientWidth;
      if (availableWidth <= 0) return;
      const widthScale = availableWidth / width;
      const heightScale = maxHeight / height;
      setScale(Math.min(1, widthScale, heightScale));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [width, height, maxHeight]);

  const scaledWidth = Math.round(width * scale);
  const scaledHeight = Math.round(height * scale);

  return (
    <div
      ref={containerRef}
      className="flex w-full items-center justify-center"
    >
      <div
        className="relative overflow-hidden rounded-2xl shadow-[0_18px_45px_rgba(15,23,42,0.14)] ring-1 ring-slate-900/10"
        style={{
          width: `${scaledWidth}px`,
          height: `${scaledHeight}px`,
        }}
      >
        <div
          style={{
            width: `${width}px`,
            height: `${height}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <PosterCanvas data={data} />
        </div>
      </div>
    </div>
  );
}
