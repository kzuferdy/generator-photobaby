import type { MilestoneData } from "@/types/milestone";

/**
 * Konfigurasi Branding & Konten Default
 * Edit file ini untuk mengubah nama akun FB Pro, link web, watermark,
 * maupun data contoh (dummy data) di seluruh aplikasi.
 */
export const BRANDING = {
  appName: "1st Birthday Milestone Card",
  appTagline: "Buat poster ulang tahun pertama Si Kecil dalam hitungan detik",
  fbProName: "Kazuma Ferdy",
  websiteLabel: "FB Pro: Kazuma Ferdy",
  websiteUrl: "https://www.facebook.com/kzuferdy",
  watermarkPrefix: "Dibuat gratis di",
  /** Teks watermark permanen yang tampil di bagian bawah poster */
  get watermarkText() {
    return `${this.watermarkPrefix} FB Pro: ${this.fbProName}`;
  },
  captionHashtags: "#1stBirthday #MilestoneBaby #UlangTahunPertama #BabyJourney",
};

/**
 * Data default saat halaman pertama kali dibuka agar poster langsung tampil penuh & estetik.
 */
export const DEFAULT_MILESTONE_DATA: MilestoneData = {
  childName: "Hagia",
  birthDate: "26 Januari 2026",
  weight: "9.8 kg",
  height: "76 cm",
  teethCount: 6,
  firstWords: ["Mama", "Papa", "Mamam"],
  favoriteFoods: ["Sup Ayam", "Alpukat", "Keju"],
  hobbies: ["Tepuk tangan", "Joget kalau dengar musik"],
  skills: ["Berdiri sendiri", "Dadah-dadah"],
  photoDataUrl: null,
  photoZoom: 1,
  photoPanX: 0,
  photoPanY: 0,
  photoShape: "arch",
  ratio: "1:1",
  themeId: "pastel-safari",
  headerStyle: "IM_ONE",
};

/**
 * Contoh cepat tambahan untuk tombol "Isi Contoh Cepat"
 */
export const QUICK_PRESETS: MilestoneData[] = [
  DEFAULT_MILESTONE_DATA,
  {
    childName: "Arka",
    birthDate: "14 Maret 2026",
    weight: "10.2 kg",
    height: "78 cm",
    teethCount: 8,
    firstWords: ["Ayah", "Bunda", "Bola"],
    favoriteFoods: ["Salmon", "Pisang", "Yoghurt"],
    hobbies: ["Main cilukba", "Kejar gelembung"],
    skills: ["Jalan 5 langkah", "Tos tangan"],
    photoDataUrl: null,
    photoZoom: 1,
    photoPanX: 0,
    photoPanY: 0,
    photoShape: "circle",
    ratio: "1:1",
    themeId: "sky-cloud",
    headerStyle: "IM_ONE",
  },
  {
    childName: "Nara",
    birthDate: "08 Mei 2026",
    weight: "9.4 kg",
    height: "75 cm",
    teethCount: 5,
    firstWords: ["Mama", "Miaw", "Air"],
    favoriteFoods: ["Bubur Jagung", "Stroberi", "Puding"],
    hobbies: ["Senyum ke kamera", "Buka tutup buku"],
    skills: ["Pegang botol", "Lambaikan tangan"],
    photoDataUrl: null,
    photoZoom: 1,
    photoPanX: 0,
    photoPanY: 0,
    photoShape: "rounded",
    ratio: "1:1",
    themeId: "peachy-blossom",
    headerStyle: "ONE",
  },
];

export const EMPTY_MILESTONE_DATA: MilestoneData = {
  childName: "",
  birthDate: "",
  weight: "",
  height: "",
  teethCount: 0,
  firstWords: [],
  favoriteFoods: [],
  hobbies: [],
  skills: [],
  photoDataUrl: null,
  photoZoom: 1,
  photoPanX: 0,
  photoPanY: 0,
  photoShape: "arch",
  ratio: "1:1",
  themeId: "pastel-safari",
  headerStyle: "IM_ONE",
};
