"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Cake,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Edit3,
  Eye,
  Loader2,
  Share2,
  Smartphone,
  Sparkles,
  Square,
} from "lucide-react";
import {
  BRANDING,
  DEFAULT_MILESTONE_DATA,
  EMPTY_MILESTONE_DATA,
  QUICK_PRESETS,
} from "@/config/branding";
import type { MilestoneData } from "@/types/milestone";
import { generateBirthdayCaption } from "@/utils/captionHelper";
import {
  buildDownloadFilename,
  exportPosterToPng,
} from "@/utils/imageHelpers";
import { EditorPanel } from "@/components/EditorPanel";
import { MobileStickyMiniPreview } from "@/components/MobileStickyMiniPreview";
import { POSTER_DIMENSIONS, PosterCanvas } from "@/components/PosterCanvas";
import { ScaledPosterPreview } from "@/components/ScaledPosterPreview";

type MobileTab = "edit" | "preview";

export function MilestoneGeneratorApp() {
  const [data, setData] = useState<MilestoneData>(DEFAULT_MILESTONE_DATA);
  const [presetIndex, setPresetIndex] = useState(0);
  const [mobileTab, setMobileTab] = useState<MobileTab>("edit");
  const [isExporting, setIsExporting] = useState(false);
  const [captionCopied, setCaptionCopied] = useState(false);
  const [showCaptionPreview, setShowCaptionPreview] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const exportRef = useRef<HTMLDivElement | null>(null);

  const captionText = useMemo(() => generateBirthdayCaption(data), [data]);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    window.setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 3200);
  };

  const handleQuickPreset = () => {
    const nextIdx = (presetIndex + 1) % QUICK_PRESETS.length;
    const preset = QUICK_PRESETS[nextIdx];
    setPresetIndex(nextIdx);
    setData((prev) => ({
      ...preset,
      ratio: prev.ratio,
      photoDataUrl: prev.photoDataUrl,
      photoZoom: prev.photoZoom,
      photoPanX: prev.photoPanX,
      photoPanY: prev.photoPanY,
    }));
    showToast("success", `Contoh data "${preset.childName}" berhasil diisi!`);
  };

  const handleReset = () => {
    setData((prev) => ({
      ...EMPTY_MILESTONE_DATA,
      ratio: prev.ratio,
      themeId: prev.themeId,
    }));
    showToast("success", "Form berhasil direset.");
  };

  const handleDownloadPng = async () => {
    if (!exportRef.current || isExporting) return;

    setIsExporting(true);
    try {
      const { width, height } = POSTER_DIMENSIONS[data.ratio];
      const pngDataUrl = await exportPosterToPng(
        exportRef.current,
        width,
        height,
        2
      );

      const link = document.createElement("a");
      link.download = buildDownloadFilename(data.childName);
      link.href = pngDataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast(
        "success",
        `Poster HD (${width * 2}×${height * 2}px) berhasil diunduh!`
      );
    } catch (err) {
      console.error(err);
      showToast(
        "error",
        "Gagal mengekspor gambar. Coba ulangi beberapa saat lagi."
      );
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyCaption = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(captionText);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = captionText;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCaptionCopied(true);
      showToast("success", "Caption FB/WA berhasil disalin!");
      window.setTimeout(() => setCaptionCopied(false), 2500);
    } catch {
      showToast("error", "Tidak dapat menyalin caption otomatis.");
    }
  };

  const { width: exportW, height: exportH } = POSTER_DIMENSIONS[data.ratio];

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-slate-800">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 h-[57px] border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
              <Cake size={18} />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
                {BRANDING.appName}
              </h1>
              <p className="hidden truncate text-[11px] text-slate-500 sm:block">
                {BRANDING.appTagline} • {BRANDING.websiteLabel}
              </p>
            </div>
          </div>

          {/* Mobile Tab Switcher */}
          <div className="flex shrink-0 items-center rounded-xl bg-slate-100 p-1 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileTab("edit")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                mobileTab === "edit"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Edit3 size={13} />
              <span>Edit Data</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileTab("preview")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                mobileTab === "preview"
                  ? "bg-white text-emerald-700 shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Eye size={13} />
              <span>Preview</span>
            </button>
          </div>

          {/* Desktop subtle badge */}
          <div className="hidden items-center gap-2 lg:flex">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles size={13} />
              <span>Client-Side • HD 1080px Export</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pt-0 pb-10 sm:px-6 lg:py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,470px)_1fr] lg:items-start">
          {/* Left Panel: Editor Form */}
          <div
            className={`${
              mobileTab === "edit" ? "block" : "hidden"
            } lg:block`}
          >
            {/* Mobile Sticky Mini Preview when editing */}
            <MobileStickyMiniPreview
              data={data}
              isExporting={isExporting}
              onOpenFullPreview={() => setMobileTab("preview")}
              onDownload={handleDownloadPng}
            />

            <div className="pt-2 lg:pt-0">
              <EditorPanel
                data={data}
                onChange={setData}
                onQuickPreset={handleQuickPreset}
                onReset={handleReset}
                onError={(msg) => showToast("error", msg)}
              />
            </div>
          </div>

          {/* Right Panel: Sticky Live Preview + Download & Share */}
          <div
            className={`${
              mobileTab === "preview" ? "block pt-4" : "hidden"
            } lg:sticky lg:top-[81px] lg:block lg:pt-0`}
          >
            <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6">
              {/* Preview Header + Quick Ratio Toggle */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Live Preview Poster
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Resolusi export: {exportW * 2} × {exportH * 2} px (PNG)
                  </p>
                </div>

                <div className="inline-flex rounded-xl bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() =>
                      setData((prev) => ({ ...prev, ratio: "1:1" }))
                    }
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      data.ratio === "1:1"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    <Square size={12} />
                    <span>1:1 Feed</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setData((prev) => ({ ...prev, ratio: "9:16" }))
                    }
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      data.ratio === "9:16"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    <Smartphone size={12} />
                    <span>9:16 Story</span>
                  </button>
                </div>
              </div>

              {/* Preview Canvas Stage */}
              <div className="flex min-h-[300px] items-center justify-center rounded-2xl bg-[#f1efe9] p-3 sm:p-5">
                <ScaledPosterPreview data={data} maxHeight={560} />
              </div>

              {/* Action Buttons: Download HD + Salin Caption */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={isExporting}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
                >
                  {isExporting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Memproses Poster HD...</span>
                    </>
                  ) : (
                    <>
                      <Download size={18} />
                      <span>Download Poster HD (PNG)</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyCaption}
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-2xl border px-5 text-sm font-bold transition active:scale-[0.99] ${
                    captionCopied
                      ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  {captionCopied ? (
                    <>
                      <Check size={18} className="text-emerald-600" />
                      <span>Caption Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={17} />
                      <span>Salin Caption FB/WA</span>
                    </>
                  )}
                </button>
              </div>

              {/* Expandable Caption Preview */}
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setShowCaptionPreview((v) => !v)}
                  className="flex w-full items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
                >
                  <span className="flex items-center gap-1.5">
                    <Share2 size={13} />
                    Lihat Template Caption FB / WhatsApp
                  </span>
                  {showCaptionPreview ? (
                    <ChevronUp size={15} />
                  ) : (
                    <ChevronDown size={15} />
                  )}
                </button>

                {showCaptionPreview && (
                  <pre className="mt-2 max-h-52 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/70 p-3 font-sans text-xs leading-relaxed whitespace-pre-wrap text-slate-700">
                    {captionText}
                  </pre>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Offscreen unscaled render node for crisp 1080px+ PNG export */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 -left-[99999px] z-[-1]"
      >
        <PosterCanvas data={data} innerRef={exportRef} />
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-4 bottom-5 left-4 z-50 flex justify-center pointer-events-none">
          <div
            className={`pointer-events-auto inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold text-white shadow-lg ${
              toast.type === "error" ? "bg-rose-600" : "bg-slate-900"
            }`}
          >
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
