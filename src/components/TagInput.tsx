"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";

interface TagInputProps {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
  maxItems?: number;
  icon?: React.ReactNode;
}

export function TagInput({
  label,
  items,
  onChange,
  placeholder = "Tambah item...",
  maxItems = 3,
  icon,
}: TagInputProps) {
  const [draft, setDraft] = useState("");
  const isFull = items.length >= maxItems;

  const handleAdd = () => {
    const cleaned = draft.trim();
    if (!cleaned || isFull) return;
    if (items.some((item) => item.toLowerCase() === cleaned.toLowerCase())) {
      setDraft("");
      return;
    }
    onChange([...items, cleaned]);
    setDraft("");
  };

  const handleRemove = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
          {icon}
          <span>{label}</span>
        </label>
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
            isFull
              ? "bg-amber-50 text-amber-700"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          {items.length}/{maxItems}
        </span>
      </div>

      {/* Existing chips */}
      {items.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {items.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-emerald-50/70 py-1 pr-1.5 pl-2.5 text-xs font-medium text-emerald-900"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="flex h-4 w-4 items-center justify-center rounded-full text-emerald-700 transition hover:bg-emerald-200/70 hover:text-emerald-950"
                aria-label={`Hapus ${item}`}
              >
                <X size={11} strokeWidth={2.5} />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Input row */}
      <div className="flex gap-1.5">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isFull}
          maxLength={32}
          placeholder={isFull ? `Maksimal ${maxItems} item tercapai` : placeholder}
          className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={isFull || !draft.trim()}
          className="inline-flex h-10 shrink-0 items-center gap-1 rounded-xl bg-slate-900 px-3 text-xs font-semibold text-white transition hover:bg-slate-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
        >
          <Plus size={14} strokeWidth={2.5} />
          <span>Tambah</span>
        </button>
      </div>
    </div>
  );
}
