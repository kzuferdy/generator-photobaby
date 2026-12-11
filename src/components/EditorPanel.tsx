"use client";

import React, { useRef, useState } from "react";
import {
  Baby,
  Calendar,
  Camera,
  Check,
  Circle,
  LayoutGrid,
  MessageCircleHeart,
  Minus,
  Music,
  Palette,
  Plus,
  RotateCcw,
  Ruler,
  Scale,
  Smartphone,
  Sparkles,
  Square,
  Trash2,
  Type,
  Upload,
  Utensils,
  Wand2,
  ZoomIn,
} from "lucide-react";
import { THEME_LIST } from "@/config/themes";
import type {
  HeaderStyle,
  MilestoneData,
  PhotoShape,
  PosterRatio,
  ThemeId,
} from "@/types/milestone";
import { readAndOptimizePhoto } from "@/utils/imageHelpers";
import { TagInput } from "@/components/TagInput";

interface EditorPanelProps {
  data: MilestoneData;
  onChange: (updater: (prev: MilestoneData) => MilestoneData) => void;
  onQuickPreset: () => void;
  onReset: () => void;
  onError: (msg: string) => void;
}

const PHOTO_SHAPES: { id: PhotoShape; label: string; previewClass: string }[] = [
  { id: "arch", label: "Kubah", previewClass: "rounded-t-full rounded-b-md" },
  { id: "circle", label: "Lingkaran", previewClass: "rounded-full" },
  { id: "rounded", label: "Kotak", previewClass: "rounded-lg" },
];

export function EditorPanel({
  data,
  onChange,
  onQuickPreset,
  onReset,
  onError,
}: EditorPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isProcessingPhoto, setIsProcessingPhoto] = useState(false);

  const updateField = <K extends keyof MilestoneData>(
    key: K,
    value: MilestoneData[K]
  ) => {
    onChange((prev) => ({ ...prev, [key]: value }));
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      onError("Mohon pilih file gambar (JPG, PNG, atau WebP).");
      return;
    }

    setIsProcessingPhoto(true);
    try {
      const dataUrl = await readAndOptimizePhoto(file);
      onChange((prev) => ({
        ...prev,
        photoDataUrl: dataUrl,
        photoZoom: 1,
        photoPanX: 0,
        photoPanY: 0,
      }));
    } catch (err) {
      onError(
        err instanceof Error ? err.message : "Gagal memproses foto anak."
      );
    } finally {
      setIsProcessingPhoto(false);
      e.target.value = "";
    }
  };

  const handleTeethStep = (delta: number) => {
    onChange((prev) => ({
      ...prev,
      teethCount: Math.max(0, Math.min(20, prev.teethCount + delta)),
    }));
  };

  return (
    <div className="space-y-4">
      {/* Quick Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs">
        <span className="text-xs font-medium text-slate-500">
          Butuh inspirasi cepat?
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onQuickPreset}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-50 px-3 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 active:scale-[0.98]"
          >
            <Wand2 size={14} />
            <span>Isi Contoh Cepat</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 active:scale-[0.98]"
          >
            <RotateCcw size={13} />
            <span>Reset Form</span>
          </button>
        </div>
      </div>

      {/* 1. Upload & Atur Foto Anak */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
        <div className="mb-3.5 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <Camera size={17} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              1. Foto Si Kecil & Bentuk Frame
            </h2>
            <p className="text-[11px] text-slate-500">
              Unggah foto dari galeri HP lalu geser & zoom agar pas
            </p>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          className="hidden"
        />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessingPhoto}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white transition hover:bg-slate-800 active:scale-[0.98] disabled:opacity-60"
          >
            <Upload size={15} />
            <span>
              {isProcessingPhoto
                ? "Memproses Foto..."
                : data.photoDataUrl
                  ? "Ganti Foto Anak"
                  : "Upload Foto dari Galeri"}
            </span>
          </button>

          {data.photoDataUrl && (
            <button
              type="button"
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  photoDataUrl: null,
                  photoZoom: 1,
                  photoPanX: 0,
                  photoPanY: 0,
                }))
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              <Trash2 size={14} />
              <span>Pakai Ilustrasi</span>
            </button>
          )}
        </div>

        {/* Bentuk Frame */}
        <div className="mt-4">
          <label className="mb-2 block text-xs font-semibold text-slate-700">
            Bentuk Frame Foto
          </label>
          <div className="grid grid-cols-3 gap-2">
            {PHOTO_SHAPES.map((shape) => {
              const active = data.photoShape === shape.id;
              return (
                <button
                  key={shape.id}
                  type="button"
                  onClick={() => updateField("photoShape", shape.id)}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-2.5 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "border-emerald-600 bg-emerald-50/70 text-emerald-800 ring-1 ring-emerald-600/20"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`h-4 w-3.5 border-2 ${shape.previewClass} ${
                      active
                        ? "border-emerald-600 bg-emerald-200/50"
                        : "border-slate-400"
                    }`}
                  />
                  <span>{shape.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Zoom & Position Sliders */}
        <div className="mt-4 space-y-3 rounded-xl bg-slate-50/80 p-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <ZoomIn size={14} className="text-slate-500" />
              Atur Posisi & Zoom Foto
            </span>
            <button
              type="button"
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  photoZoom: 1,
                  photoPanX: 0,
                  photoPanY: 0,
                }))
              }
              className="text-[11px] font-semibold text-emerald-700 hover:underline"
            >
              Reset Posisi
            </button>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-slate-600">
              <span>Zoom Skala</span>
              <span className="font-semibold">{data.photoZoom.toFixed(2)}x</span>
            </div>
            <input
              type="range"
              min={1}
              max={2.4}
              step={0.05}
              value={data.photoZoom}
              onChange={(e) =>
                updateField("photoZoom", parseFloat(e.target.value))
              }
              className="h-2 w-full cursor-pointer accent-emerald-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-600">
                <span>Kiri / Kanan</span>
                <span className="font-semibold">{data.photoPanX}%</span>
              </div>
              <input
                type="range"
                min={-45}
                max={45}
                step={1}
                value={data.photoPanX}
                onChange={(e) =>
                  updateField("photoPanX", parseInt(e.target.value, 10))
                }
                className="h-2 w-full cursor-pointer accent-emerald-600"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-600">
                <span>Atas / Bawah</span>
                <span className="font-semibold">{data.photoPanY}%</span>
              </div>
              <input
                type="range"
                min={-45}
                max={45}
                step={1}
                value={data.photoPanY}
                onChange={(e) =>
                  updateField("photoPanY", parseInt(e.target.value, 10))
                }
                className="h-2 w-full cursor-pointer accent-emerald-600"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Identitas & Pertumbuhan */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
        <div className="mb-3.5 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <Baby size={17} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              2. Identitas & Pertumbuhan
            </h2>
            <p className="text-[11px] text-slate-500">
              Data usia 1 tahun Si Kecil
            </p>
          </div>
        </div>

        <div className="space-y-3.5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Nama Panggilan Anak
              </label>
              <input
                type="text"
                value={data.childName}
                onChange={(e) => updateField("childName", e.target.value)}
                maxLength={24}
                placeholder="Contoh: Hagia"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
                <Calendar size={12} className="text-slate-400" />
                Tanggal Lahir
              </label>
              <input
                type="text"
                value={data.birthDate}
                onChange={(e) => updateField("birthDate", e.target.value)}
                maxLength={30}
                placeholder="Contoh: 26 Januari 2026"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
                <Scale size={12} className="text-slate-400" />
                Berat Badan (kg)
              </label>
              <input
                type="text"
                value={data.weight}
                onChange={(e) => updateField("weight", e.target.value)}
                maxLength={14}
                placeholder="9.8 kg"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
                <Ruler size={12} className="text-slate-400" />
                Tinggi Badan (cm)
              </label>
              <input
                type="text"
                value={data.height}
                onChange={(e) => updateField("height", e.target.value)}
                maxLength={14}
                placeholder="76 cm"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              />
            </div>
          </div>

          {/* Stepper Jumlah Gigi */}
          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5">
            <div>
              <span className="block text-xs font-semibold text-slate-700">
                Jumlah Gigi yang Tumbuh
              </span>
              <span className="text-[11px] text-slate-500">
                Pilih dari 0 sampai 20 gigi
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleTeethStep(-1)}
                disabled={data.teethCount <= 0}
                aria-label="Kurangi jumlah gigi"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 active:scale-95 disabled:opacity-40"
              >
                <Minus size={15} />
              </button>
              <span className="min-w-[54px] text-center text-sm font-bold text-slate-800">
                {data.teethCount} gigi
              </span>
              <button
                type="button"
                onClick={() => handleTeethStep(1)}
                disabled={data.teethCount >= 20}
                aria-label="Tambah jumlah gigi"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 active:scale-95 disabled:opacity-40"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pencapaian & Favorit */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
        <div className="mb-3.5 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
            <Sparkles size={17} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              3. Pencapaian & Hal Favorit
            </h2>
            <p className="text-[11px] text-slate-500">
              Tambahkan hingga 3 poin singkat per kategori
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <TagInput
            label="Kata Pertama"
            items={data.firstWords}
            onChange={(items) => updateField("firstWords", items)}
            placeholder="Contoh: Mama, Papa..."
            icon={<MessageCircleHeart size={13} className="text-emerald-600" />}
          />

          <TagInput
            label="Makanan Favorit"
            items={data.favoriteFoods}
            onChange={(items) => updateField("favoriteFoods", items)}
            placeholder="Contoh: Sup Ayam, Alpukat..."
            icon={<Utensils size={13} className="text-amber-600" />}
          />

          <TagInput
            label="Skill yang Sudah Bisa"
            items={data.skills}
            onChange={(items) => updateField("skills", items)}
            placeholder="Contoh: Berdiri sendiri..."
            icon={<Sparkles size={13} className="text-rose-500" />}
          />

          <TagInput
            label="Hobi / Kebiasaan Lucu"
            items={data.hobbies}
            onChange={(items) => updateField("hobbies", items)}
            placeholder="Contoh: Tepuk tangan..."
            icon={<Music size={13} className="text-sky-600" />}
          />
        </div>
      </section>

      {/* 4. Kustomisasi Tema & Rasio Poster */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
        <div className="mb-3.5 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
            <Palette size={17} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              4. Tema Warna & Rasio Poster
            </h2>
            <p className="text-[11px] text-slate-500">
              Sesuaikan ukuran untuk Feed atau WhatsApp/FB Story
            </p>
          </div>
        </div>

        {/* Rasio */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700">
            Rasio Ukuran Poster
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            {(
              [
                {
                  id: "1:1" as PosterRatio,
                  title: "Feed / Square (1:1)",
                  desc: "1080 × 1080px (FB & IG)",
                  icon: <Square size={16} />,
                },
                {
                  id: "9:16" as PosterRatio,
                  title: "Story / Status (9:16)",
                  desc: "1080 × 1920px (WA & FB Story)",
                  icon: <Smartphone size={16} />,
                },
              ] as const
            ).map((opt) => {
              const active = data.ratio === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateField("ratio", opt.id)}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                    active
                      ? "border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600/20"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div
                    className={`mt-0.5 ${
                      active ? "text-emerald-700" : "text-slate-400"
                    }`}
                  >
                    {opt.icon}
                  </div>
                  <div>
                    <div
                      className={`text-xs font-bold ${
                        active ? "text-emerald-900" : "text-slate-700"
                      }`}
                    >
                      {opt.title}
                    </div>
                    <div className="text-[10.5px] text-slate-500">
                      {opt.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gaya Judul */}
        <div className="mt-4 space-y-2">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <Type size={13} className="text-slate-400" />
            Gaya Judul Utama
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: "IM_ONE" as HeaderStyle, label: "I'M ONE!" },
                { id: "ONE" as HeaderStyle, label: "ONE" },
              ] as const
            ).map((opt) => {
              const active = data.headerStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateField("headerStyle", opt.id)}
                  className={`flex h-10 items-center justify-center gap-1.5 rounded-xl border text-xs font-bold transition ${
                    active
                      ? "border-emerald-600 bg-emerald-50/70 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <LayoutGrid size={13} className="opacity-70" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tema Warna */}
        <div className="mt-4 space-y-2">
          <label className="block text-xs font-semibold text-slate-700">
            Palet Tema Warna
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {THEME_LIST.map((theme) => {
              const active = data.themeId === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => updateField("themeId", theme.id as ThemeId)}
                  className={`flex items-center justify-between rounded-xl border p-2.5 text-left transition ${
                    active
                      ? "border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600/20"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-xs font-bold text-slate-800">
                        {theme.name}
                      </span>
                      {active && (
                        <Check
                          size={13}
                          className="shrink-0 text-emerald-700"
                          strokeWidth={2.8}
                        />
                      )}
                    </div>
                    <p className="truncate text-[10.5px] text-slate-500">
                      {theme.subtitle}
                    </p>
                  </div>

                  <div className="flex shrink-0 -space-x-1.5">
                    {theme.swatches.map((color, idx) => (
                      <span
                        key={idx}
                        className="h-5 w-5 rounded-full border-2 border-white shadow-xs"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
