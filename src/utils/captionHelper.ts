import { BRANDING } from "@/config/branding";
import type { MilestoneData } from "@/types/milestone";

/**
 * Menghasilkan template caption lucu siap posting untuk Facebook & WhatsApp Story.
 */
export function generateBirthdayCaption(data: MilestoneData): string {
  const name = data.childName.trim() || "Si Kecil";
  const birth = data.birthDate.trim() || "-";
  const weight = formatWeight(data.weight);
  const height = formatHeight(data.height);
  const teeth =
    data.teethCount === 0
      ? "masih proses tumbuh"
      : `${data.teethCount} gigi mungil`;

  const lines: string[] = [
    `Selamat Ulang Tahun Pertama, ${name}! 🎂✨`,
    `Nggak terasa sudah genap 1 tahun sejak lahir pada ${birth}.`,
    ``,
    `📌 Update Pencapaian ${name} di usia 1 tahun:`,
    `⚖️ Berat Badan: ${weight}`,
    `📏 Tinggi Badan: ${height}`,
    `🦷 Gigi: ${teeth}`,
  ];

  if (data.firstWords.length > 0) {
    lines.push(`💬 Kata Pertama: ${data.firstWords.join(", ")}`);
  }
  if (data.favoriteFoods.length > 0) {
    lines.push(`🥣 Makanan Favorit: ${data.favoriteFoods.join(", ")}`);
  }
  if (data.skills.length > 0) {
    lines.push(`🌟 Skill Baru: ${data.skills.join(", ")}`);
  }
  if (data.hobbies.length > 0) {
    lines.push(`🎵 Kebiasaan Lucu: ${data.hobbies.join(", ")}`);
  }

  lines.push(
    ``,
    `Tumbuh sehat, ceria, dan selalu jadi kebanggaan ayah & bunda ya, Nak! 💛`,
    ``,
    `(${BRANDING.watermarkText})`,
    BRANDING.captionHashtags
  );

  return lines.join("\n");
}

export function formatWeight(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "-";
  return /kg/i.test(trimmed) ? trimmed : `${trimmed} kg`;
}

export function formatHeight(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "-";
  return /cm/i.test(trimmed) ? trimmed : `${trimmed} cm`;
}
