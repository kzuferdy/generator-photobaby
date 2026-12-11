"use client";

import React from "react";
import { Download, Eye, Loader2 } from "lucide-react";
import { POSTER_THEMES } from "@/config/themes";
import type { MilestoneData } from "@/types/milestone";
import { POSTER_DIMENSIONS, PosterCanvas } from "@/components/PosterCanvas";

interface MobileStickyMiniPreviewProps {
  data: MilestoneData;
  isExporting: boolean;
  onOpenFullPreview: () => void;
  onDownload: () => void;
}

/**
 * Sticky mini preview khusus layar mobile saat berada di tab "Edit Data"
 * agar orang tua tetap bisa melihat perubahan poster secara real-time tanpa scroll jauh.
 */
export function MobileStickyMiniPreview({
  data,
  isExporting,
  onOpenFullPreview,
  onDownload,
}: MobileStickyMiniPreviewProps) {
  const { width, height } = POSTER_DIMENSIONS[data.ratio];
  const theme = POSTER_THEMES[data.themeId];
  const thumbWidth = data.ratio === "1:1" ? 56 : 36;
  const thumbScale = thumbWidth / width;
  const thumbHeight = Math.round(height * thumbScale);

  return (
    <div className="sticky top-[57px] z-20 -mx-4 mb-4 border-b border-slate-200/90 bg-white/95 px-4 py-2.5 shadow-xs backdrop-blur-md lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenFullPreview}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <div
            className="relative shrink-0 overflow-hidden rounded-lg shadow-xs ring-1 ring-slate-900/10"
            style={{ width: `${thumbWidth}px`, height: `${thumbHeight}px` }}
          >
            <div
              style={{
                width: `${width}px`,
                height: `${height}px`,
                transform: `scale(${thumbScale})`,
                transformOrigin: "top left",
              }}
            >
              <PosterCanvas data={data} />
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-xs font-bold text-slate-800">
                {data.childName.trim() || "Si Kecil"}
              </span>
              <span className="shrink-0 rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                {data.ratio}
              </span>
            </div>
            <p className="truncate text-[11px] text-slate-500">
              Tema {theme.name} • Ketuk untuk perbesar
            </p>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenFullPreview}
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 active:scale-95"
          >
            <Eye size={14} />
            <span>Preview</span>
          </button>

          <button
            type="button"
            onClick={onDownload}
            disabled={isExporting}
            aria-label="Download Poster PNG"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs transition active:scale-95 disabled:opacity-60"
          >
            {isExporting ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Download size={15} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
