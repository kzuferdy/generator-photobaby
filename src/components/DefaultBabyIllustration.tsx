import type { PosterTheme } from "@/types/milestone";

interface DefaultBabyIllustrationProps {
  theme: PosterTheme;
}

/**
 * Ilustrasi vektor bawaan agar poster langsung tampil penuh & estetik
 * sebelum orang tua mengunggah foto anak, serta 100% aman dari error CORS saat export.
 */
export function DefaultBabyIllustration({ theme }: DefaultBabyIllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 260"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ilustrasi bayi ulang tahun pertama"
    >
      <defs>
        <linearGradient id="babyBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={theme.primarySoft} />
          <stop offset="100%" stopColor={theme.secondarySoft} />
        </linearGradient>
      </defs>

      {/* Soft backdrop */}
      <rect width="240" height="260" fill="url(#babyBg)" />

      {/* Confetti / sparkles */}
      <circle cx="38" cy="52" r="5" fill={theme.secondary} opacity="0.45" />
      <circle cx="204" cy="64" r="6" fill={theme.primary} opacity="0.35" />
      <circle cx="52" cy="145" r="4" fill={theme.primary} opacity="0.3" />
      <circle cx="195" cy="140" r="4.5" fill={theme.secondary} opacity="0.4" />
      <path
        d="M188 34 L191 41 L198 44 L191 47 L188 54 L185 47 L178 44 L185 41 Z"
        fill={theme.secondary}
        opacity="0.7"
      />
      <path
        d="M44 90 L46 95 L51 97 L46 99 L44 104 L42 99 L37 97 L42 95 Z"
        fill={theme.primary}
        opacity="0.55"
      />

      {/* Party Crown */}
      <g transform="translate(88, 36)">
        <path
          d="M8 38 L4 12 L22 24 L32 4 L42 24 L60 12 L56 38 Z"
          fill={theme.secondary}
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="4" cy="11" r="4" fill="#FFF7DF" />
        <circle cx="32" cy="4" r="4.5" fill="#FFF7DF" />
        <circle cx="60" cy="11" r="4" fill="#FFF7DF" />
        <rect x="8" y="34" width="48" height="7" rx="3.5" fill={theme.primary} />
      </g>

      {/* Baby shoulders / romper */}
      <path
        d="M52 260 C54 202, 82 182, 120 182 C158 182, 186 202, 188 260 Z"
        fill={theme.primary}
      />
      {/* Cute collar */}
      <path
        d="M90 186 Q105 204 120 190 Q135 204 150 186"
        fill="#FFFFFF"
        opacity="0.92"
      />
      {/* Number 1 on shirt */}
      <circle cx="120" cy="228" r="16" fill="#FFFFFF" opacity="0.22" />
      <text
        x="120"
        y="235"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="20"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        1
      </text>

      {/* Ears */}
      <circle cx="67" cy="126" r="14" fill="#FAD4BD" />
      <circle cx="67" cy="126" r="7" fill="#F2B89B" opacity="0.6" />
      <circle cx="173" cy="126" r="14" fill="#FAD4BD" />
      <circle cx="173" cy="126" r="7" fill="#F2B89B" opacity="0.6" />

      {/* Face */}
      <ellipse cx="120" cy="124" rx="52" ry="50" fill="#FCE0CD" />

      {/* Soft curly hair tuft */}
      <path
        d="M72 104 C74 72, 166 72, 168 104 C156 88, 138 88, 125 94 C112 84, 88 88, 72 104 Z"
        fill="#6E4E3E"
      />
      <path
        d="M112 78 C116 66, 130 68, 126 80"
        fill="none"
        stroke="#6E4E3E"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Rosy cheeks */}
      <ellipse cx="88" cy="133" rx="10" ry="6" fill="#F49A8E" opacity="0.48" />
      <ellipse cx="152" cy="133" rx="10" ry="6" fill="#F49A8E" opacity="0.48" />

      {/* Happy eyes */}
      <circle cx="98" cy="118" r="5.5" fill="#3A2A24" />
      <circle cx="100" cy="116" r="1.8" fill="#FFFFFF" />
      <circle cx="142" cy="118" r="5.5" fill="#3A2A24" />
      <circle cx="144" cy="116" r="1.8" fill="#FFFFFF" />

      {/* Eyebrows */}
      <path
        d="M91 107 Q98 103 105 107"
        fill="none"
        stroke="#6E4E3E"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M135 107 Q142 103 149 107"
        fill="none"
        stroke="#6E4E3E"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Cute nose */}
      <path
        d="M117 125 Q120 129 123 125"
        fill="none"
        stroke="#D89D82"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Big happy smile with tiny baby tooth */}
      <path
        d="M104 139 Q120 155 136 139 Z"
        fill="#D96B64"
      />
      <rect x="115" y="139" width="10" height="4.5" rx="1.5" fill="#FFFFFF" />
    </svg>
  );
}
