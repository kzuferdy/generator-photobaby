import React from "react";
import {
  Calendar,
  MessageCircleHeart,
  Music,
  Ruler,
  Scale,
  Sparkles,
  Utensils,
} from "lucide-react";
import { BRANDING } from "@/config/branding";
import { POSTER_THEMES } from "@/config/themes";
import { fredoka, playfair, plusJakarta } from "@/lib/fonts";
import type { MilestoneData, PhotoShape, PosterTheme } from "@/types/milestone";
import { formatHeight, formatWeight } from "@/utils/captionHelper";
import { DefaultBabyIllustration } from "@/components/DefaultBabyIllustration";

interface PosterCanvasProps {
  data: MilestoneData;
  innerRef?: React.Ref<HTMLDivElement>;
}

export const POSTER_DIMENSIONS = {
  "1:1": { width: 540, height: 540 },
  "9:16": { width: 540, height: 960 },
} as const;

function getShapeBorderRadius(shape: PhotoShape): string {
  switch (shape) {
    case "circle":
      return "9999px";
    case "arch":
      return "9999px 9999px 26px 26px";
    case "rounded":
      return "26px";
  }
}

/**
 * Ilustrasi gigi mungil lucu untuk kartu Jumlah Gigi
 */
function CuteToothIcon({ color, size = 18 }: { color: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7.5 3.5C5.2 3.5 3.5 5.4 3.5 8.1C3.5 10.9 4.7 13.4 5.5 16.5C6.1 18.8 6.8 20.5 8.2 20.5C9.4 20.5 9.9 18.5 10.6 16.5C11 15.3 11.4 14.8 12 14.8C12.6 14.8 13 15.3 13.4 16.5C14.1 18.5 14.6 20.5 15.8 20.5C17.2 20.5 17.9 18.8 18.5 16.5C19.3 13.4 20.5 10.9 20.5 8.1C20.5 5.4 18.8 3.5 16.5 3.5C14.8 3.5 13.6 4.4 12 4.4C10.4 4.4 9.2 3.5 7.5 3.5Z"
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="9.6" cy="9.2" r="0.9" fill={color} />
      <circle cx="14.4" cy="9.2" r="0.9" fill={color} />
      <path
        d="M10.4 11.3C10.9 12 13.1 12 13.6 11.3"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PhotoFrame({
  data,
  theme,
  width,
  height,
}: {
  data: MilestoneData;
  theme: PosterTheme;
  width: number;
  height: number;
}) {
  const radius = getShapeBorderRadius(data.photoShape);
  const posX = 50 - data.photoPanX;
  const posY = 50 - data.photoPanY;

  return (
    <div
      className="relative shrink-0"
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      {/* Decorative offset outline */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          borderRadius: radius,
          border: `2px dashed ${theme.frameOuter}`,
          transform: "translate(5px, 5px)",
          opacity: 0.75,
        }}
      />

      {/* Main frame */}
      <div
        className="relative h-full w-full overflow-hidden"
        style={{
          borderRadius: radius,
          border: `4px solid #FFFFFF`,
          backgroundColor: theme.frameInner,
          boxShadow: "0 10px 26px rgba(30, 41, 59, 0.10)",
        }}
      >
        {data.photoDataUrl ? (
          <img
            src={data.photoDataUrl}
            alt={data.childName || "Foto anak"}
            className="h-full w-full select-none"
            style={{
              objectFit: "cover",
              objectPosition: `${posX}% ${posY}%`,
              transform: `scale(${data.photoZoom})`,
              transformOrigin: `${posX}% ${posY}%`,
            }}
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              transform: `translate(${data.photoPanX * 0.4}%, ${data.photoPanY * 0.4}%) scale(${data.photoZoom})`,
              transformOrigin: "50% 50%",
            }}
          >
            <DefaultBabyIllustration theme={theme} />
          </div>
        )}
      </div>

      {/* Tiny editorial sparkle accents */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute -top-2 -right-2"
        aria-hidden="true"
      >
        <path
          d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
          fill={theme.secondary}
        />
      </svg>
      <div
        className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 rounded-full"
        style={{ backgroundColor: theme.primary, border: "2px solid #FFFFFF" }}
      />
    </div>
  );
}

function BentoCard({
  title,
  items,
  icon,
  accentColor,
  accentSoft,
  theme,
  compact = false,
}: {
  title: string;
  items: string[];
  icon: React.ReactNode;
  accentColor: string;
  accentSoft: string;
  theme: PosterTheme;
  compact?: boolean;
}) {
  return (
    <div
      className="flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: theme.cardBg,
        border: `1.5px solid ${theme.cardBorder}`,
        borderRadius: compact ? "16px" : "20px",
        padding: compact ? "10px 12px" : "14px 16px",
        boxShadow: "0 4px 14px rgba(15, 23, 42, 0.03)",
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="flex shrink-0 items-center justify-center rounded-full"
          style={{
            width: compact ? "24px" : "28px",
            height: compact ? "24px" : "28px",
            backgroundColor: accentSoft,
            color: accentColor,
          }}
        >
          {icon}
        </div>
        <h3
          className="truncate uppercase tracking-wider"
          style={{
            fontFamily: fredoka.style.fontFamily,
            fontSize: compact ? "10.5px" : "11.5px",
            fontWeight: 600,
            color: theme.textMuted,
          }}
        >
          {title}
        </h3>
      </div>

      <div
        className="mt-1.5 flex flex-wrap items-center gap-1.5"
        style={{ minHeight: compact ? "48px" : "64px", alignContent: "flex-start" }}
      >
        {items.length > 0 ? (
          items.slice(0, 3).map((item, idx) => (
            <span
              key={`${title}-${idx}`}
              className="inline-flex items-center leading-snug"
              style={{
                fontFamily: plusJakarta.style.fontFamily,
                fontSize: compact ? "11px" : "12.5px",
                fontWeight: 600,
                color: theme.textMain,
                backgroundColor: idx === 0 ? accentSoft : theme.statsBg,
                borderRadius: "9999px",
                padding: compact ? "3px 9px" : "5px 11px",
              }}
            >
              {item}
            </span>
          ))
        ) : (
          <span
            className="italic"
            style={{
              fontFamily: plusJakarta.style.fontFamily,
              fontSize: compact ? "11px" : "12px",
              color: theme.textMuted,
              opacity: 0.7,
            }}
          >
            Belum diisi
          </span>
        )}
      </div>
    </div>
  );
}

function WatermarkBar({ theme }: { theme: PosterTheme }) {
  return (
    <div className="flex w-full items-center justify-center">
      <div
        className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1"
        style={{
          backgroundColor: theme.watermarkBg,
          color: theme.watermarkText,
          fontFamily: plusJakarta.style.fontFamily,
          fontSize: "10.5px",
          fontWeight: 600,
          letterSpacing: "0.02em",
        }}
      >
        <Sparkles size={11} strokeWidth={2.3} />
        <span>{BRANDING.watermarkText}</span>
      </div>
    </div>
  );
}

export function PosterCanvas({ data, innerRef }: PosterCanvasProps) {
  const theme = POSTER_THEMES[data.themeId];
  const { width, height } = POSTER_DIMENSIONS[data.ratio];
  const displayName = data.childName.trim() || "Si Kecil";
  const displayDate = data.birthDate.trim() || "Tanggal Lahir";
  const heroTitle = data.headerStyle === "ONE" ? "ONE" : "I'M ONE!";

  const nameLength = displayName.length;
  const squareNameSize = nameLength > 13 ? "22px" : nameLength > 9 ? "26px" : "30px";
  const storyNameSize = nameLength > 14 ? "28px" : nameLength > 10 ? "32px" : "36px";

  const teethLabel =
    data.teethCount === 0 ? "0 Gigi" : `${data.teethCount} Gigi`;

  return (
    <div
      ref={innerRef}
      className={`relative flex flex-col overflow-hidden select-none ${fredoka.variable} ${playfair.variable} ${plusJakarta.variable}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        background: theme.posterBgGradient,
        color: theme.textMain,
        fontFamily: plusJakarta.style.fontFamily,
      }}
    >
      {/* Subtle decorative background accents */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full"
        style={{ backgroundColor: theme.primarySoft, opacity: 0.65 }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-14 h-44 w-44 rounded-full"
        style={{ backgroundColor: theme.secondarySoft, opacity: 0.65 }}
      />
      <div
        className="pointer-events-none absolute inset-3 rounded-[22px]"
        style={{
          border: `1px solid ${theme.cardBorder}`,
          opacity: 0.75,
        }}
      />

      {data.ratio === "1:1" ? (
        /* ================= 1:1 SQUARE LAYOUT (540x540 -> 1080x1080) ================= */
        <div className="relative z-10 flex h-full w-full flex-col justify-between p-[22px] pb-[18px]">
          {/* Top Header + Photo Section */}
          <div className="flex items-center gap-4">
            <PhotoFrame
              data={data}
              theme={theme}
              width={184}
              height={data.photoShape === "arch" ? 204 : 184}
            />

            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center">
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 uppercase tracking-widest"
                  style={{
                    backgroundColor: theme.badgeBg,
                    color: theme.badgeText,
                    fontFamily: fredoka.style.fontFamily,
                    fontSize: "9.5px",
                    fontWeight: 600,
                  }}
                >
                  <Sparkles size={10} />
                  1st Birthday
                </span>
              </div>

              <h1
                className="mt-1.5 leading-none tracking-tight"
                style={{
                  fontFamily: playfair.style.fontFamily,
                  fontSize: data.headerStyle === "ONE" ? "50px" : "40px",
                  fontWeight: 800,
                  fontStyle: "italic",
                  color: theme.primary,
                }}
              >
                {heroTitle}
              </h1>

              <h2
                className="mt-0.5 truncate leading-tight"
                style={{
                  fontFamily: fredoka.style.fontFamily,
                  fontSize: squareNameSize,
                  fontWeight: 700,
                  color: theme.textMain,
                }}
              >
                {displayName}
              </h2>

              <div
                className="mt-1 flex items-center gap-1.5"
                style={{
                  fontFamily: plusJakarta.style.fontFamily,
                  fontSize: "11.5px",
                  fontWeight: 600,
                  color: theme.textMuted,
                }}
              >
                <Calendar size={12} color={theme.secondary} strokeWidth={2.4} />
                <span className="truncate">{displayDate}</span>
              </div>

              {/* Compact 3-stat strip */}
              <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                <div
                  className="flex flex-col items-center justify-center rounded-xl px-1.5 py-1.5 text-center"
                  style={{
                    backgroundColor: theme.statsBg,
                    border: `1px solid ${theme.cardBorder}`,
                  }}
                >
                  <Scale size={13} color={theme.primary} strokeWidth={2.2} />
                  <span
                    className="mt-0.5 truncate w-full"
                    style={{
                      fontFamily: fredoka.style.fontFamily,
                      fontSize: "12px",
                      fontWeight: 600,
                      color: theme.textMain,
                    }}
                  >
                    {formatWeight(data.weight)}
                  </span>
                  <span
                    style={{
                      fontSize: "8.5px",
                      fontWeight: 600,
                      color: theme.textMuted,
                    }}
                  >
                    Berat
                  </span>
                </div>

                <div
                  className="flex flex-col items-center justify-center rounded-xl px-1.5 py-1.5 text-center"
                  style={{
                    backgroundColor: theme.statsBg,
                    border: `1px solid ${theme.cardBorder}`,
                  }}
                >
                  <Ruler size={13} color={theme.secondary} strokeWidth={2.2} />
                  <span
                    className="mt-0.5 truncate w-full"
                    style={{
                      fontFamily: fredoka.style.fontFamily,
                      fontSize: "12px",
                      fontWeight: 600,
                      color: theme.textMain,
                    }}
                  >
                    {formatHeight(data.height)}
                  </span>
                  <span
                    style={{
                      fontSize: "8.5px",
                      fontWeight: 600,
                      color: theme.textMuted,
                    }}
                  >
                    Tinggi
                  </span>
                </div>

                <div
                  className="flex flex-col items-center justify-center rounded-xl px-1.5 py-1.5 text-center"
                  style={{
                    backgroundColor: theme.statsBg,
                    border: `1px solid ${theme.cardBorder}`,
                  }}
                >
                  <CuteToothIcon color={theme.primary} size={14} />
                  <span
                    className="mt-0.5 truncate w-full"
                    style={{
                      fontFamily: fredoka.style.fontFamily,
                      fontSize: "12px",
                      fontWeight: 600,
                      color: theme.textMain,
                    }}
                  >
                    {teethLabel}
                  </span>
                  <span
                    style={{
                      fontSize: "8.5px",
                      fontWeight: 600,
                      color: theme.textMuted,
                    }}
                  >
                    Tumbuh
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bento 2x2 Grid */}
          <div className="my-2.5 grid flex-1 grid-cols-2 gap-2.5">
            <BentoCard
              title="Kata Pertama"
              items={data.firstWords}
              icon={<MessageCircleHeart size={13} strokeWidth={2.3} />}
              accentColor={theme.primary}
              accentSoft={theme.primarySoft}
              theme={theme}
              compact
            />
            <BentoCard
              title="Makanan Favorit"
              items={data.favoriteFoods}
              icon={<Utensils size={13} strokeWidth={2.3} />}
              accentColor={theme.secondary}
              accentSoft={theme.secondarySoft}
              theme={theme}
              compact
            />
            <BentoCard
              title="Skill yang Bisa"
              items={data.skills}
              icon={<Sparkles size={13} strokeWidth={2.3} />}
              accentColor={theme.secondary}
              accentSoft={theme.secondarySoft}
              theme={theme}
              compact
            />
            <BentoCard
              title="Hobi & Kebiasaan"
              items={data.hobbies}
              icon={<Music size={13} strokeWidth={2.3} />}
              accentColor={theme.primary}
              accentSoft={theme.primarySoft}
              theme={theme}
              compact
            />
          </div>

          {/* Permanent Watermark */}
          <WatermarkBar theme={theme} />
        </div>
      ) : (
        /* ================= 9:16 STORY LAYOUT (540x960 -> 1080x1920) ================= */
        <div className="relative z-10 flex h-full w-full flex-col justify-between px-[28px] pt-[30px] pb-[22px]">
          {/* Editorial Header */}
          <div className="flex flex-col items-center text-center">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 uppercase tracking-[0.18em]"
              style={{
                backgroundColor: theme.badgeBg,
                color: theme.badgeText,
                fontFamily: fredoka.style.fontFamily,
                fontSize: "10.5px",
                fontWeight: 600,
              }}
            >
              <Sparkles size={11} />
              1st Birthday Milestone
            </span>

            <h1
              className="mt-2.5 leading-none tracking-tight"
              style={{
                fontFamily: playfair.style.fontFamily,
                fontSize: data.headerStyle === "ONE" ? "74px" : "60px",
                fontWeight: 800,
                fontStyle: "italic",
                color: theme.primary,
              }}
            >
              {heroTitle}
            </h1>

            <h2
              className="mt-1 max-w-full truncate leading-tight"
              style={{
                fontFamily: fredoka.style.fontFamily,
                fontSize: storyNameSize,
                fontWeight: 700,
                color: theme.textMain,
              }}
            >
              {displayName}
            </h2>

            <div
              className="mt-1.5 inline-flex items-center gap-1.5 rounded-full px-3 py-0.5"
              style={{
                backgroundColor: theme.statsBg,
                color: theme.textMuted,
                fontFamily: plusJakarta.style.fontFamily,
                fontSize: "12.5px",
                fontWeight: 600,
              }}
            >
              <Calendar size={13} color={theme.secondary} strokeWidth={2.4} />
              <span>Lahir {displayDate}</span>
            </div>
          </div>

          {/* Centerpiece Photo */}
          <div className="my-3 flex items-center justify-center">
            <PhotoFrame
              data={data}
              theme={theme}
              width={254}
              height={data.photoShape === "arch" ? 282 : 254}
            />
          </div>

          {/* Growth & Teeth Highlight Strip */}
          <div className="grid grid-cols-3 gap-2.5">
            <div
              className="flex flex-col items-center justify-center rounded-2xl px-2 py-2.5 text-center"
              style={{
                backgroundColor: theme.cardBg,
                border: `1.5px solid ${theme.cardBorder}`,
                boxShadow: "0 4px 12px rgba(15, 23, 42, 0.03)",
              }}
            >
              <div
                className="flex h-7 w-7 items-center justify-center rounded-full"
                style={{ backgroundColor: theme.primarySoft }}
              >
                <Scale size={15} color={theme.primary} strokeWidth={2.3} />
              </div>
              <span
                className="mt-1 truncate w-full"
                style={{
                  fontFamily: fredoka.style.fontFamily,
                  fontSize: "16px",
                  fontWeight: 600,
                  color: theme.textMain,
                }}
              >
                {formatWeight(data.weight)}
              </span>
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  color: theme.textMuted,
                }}
              >
                Berat Badan
              </span>
            </div>

            <div
              className="flex flex-col items-center justify-center rounded-2xl px-2 py-2.5 text-center"
              style={{
                backgroundColor: theme.cardBg,
                border: `1.5px solid ${theme.cardBorder}`,
                boxShadow: "0 4px 12px rgba(15, 23, 42, 0.03)",
              }}
            >
              <div
                className="flex h-7 w-7 items-center justify-center rounded-full"
                style={{ backgroundColor: theme.secondarySoft }}
              >
                <Ruler size={15} color={theme.secondary} strokeWidth={2.3} />
              </div>
              <span
                className="mt-1 truncate w-full"
                style={{
                  fontFamily: fredoka.style.fontFamily,
                  fontSize: "16px",
                  fontWeight: 600,
                  color: theme.textMain,
                }}
              >
                {formatHeight(data.height)}
              </span>
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  color: theme.textMuted,
                }}
              >
                Tinggi Badan
              </span>
            </div>

            <div
              className="flex flex-col items-center justify-center rounded-2xl px-2 py-2.5 text-center"
              style={{
                backgroundColor: theme.cardBg,
                border: `1.5px solid ${theme.cardBorder}`,
                boxShadow: "0 4px 12px rgba(15, 23, 42, 0.03)",
              }}
            >
              <div
                className="flex h-7 w-7 items-center justify-center rounded-full"
                style={{ backgroundColor: theme.primarySoft }}
              >
                <CuteToothIcon color={theme.primary} size={17} />
              </div>
              <span
                className="mt-1 truncate w-full"
                style={{
                  fontFamily: fredoka.style.fontFamily,
                  fontSize: "16px",
                  fontWeight: 600,
                  color: theme.textMain,
                }}
              >
                {teethLabel}
              </span>
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  color: theme.textMuted,
                }}
              >
                Gigi Tumbuh
              </span>
            </div>
          </div>

          {/* 2x2 Bento Grid */}
          <div className="my-3 grid flex-1 grid-cols-2 gap-3">
            <BentoCard
              title="Kata Pertama"
              items={data.firstWords}
              icon={<MessageCircleHeart size={15} strokeWidth={2.3} />}
              accentColor={theme.primary}
              accentSoft={theme.primarySoft}
              theme={theme}
            />
            <BentoCard
              title="Makanan Favorit"
              items={data.favoriteFoods}
              icon={<Utensils size={15} strokeWidth={2.3} />}
              accentColor={theme.secondary}
              accentSoft={theme.secondarySoft}
              theme={theme}
            />
            <BentoCard
              title="Skill yang Bisa"
              items={data.skills}
              icon={<Sparkles size={15} strokeWidth={2.3} />}
              accentColor={theme.secondary}
              accentSoft={theme.secondarySoft}
              theme={theme}
            />
            <BentoCard
              title="Hobi & Kebiasaan"
              items={data.hobbies}
              icon={<Music size={15} strokeWidth={2.3} />}
              accentColor={theme.primary}
              accentSoft={theme.primarySoft}
              theme={theme}
            />
          </div>

          {/* Permanent Watermark */}
          <WatermarkBar theme={theme} />
        </div>
      )}
    </div>
  );
}
