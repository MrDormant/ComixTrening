/**
 * Список глав комикса.
 * Данные отделены от вёрстки: чтобы добавить главу, правишь этот файл,
 * а не каждый компонент меню.
 */
export const CHAPTERS = [
  { path: "/", id: "home", num: "01", label: "История" },
  { path: "/guide", id: "guide", num: "02", label: "6 шагов" },
  { path: "/goal", id: "goal", num: "03", label: "Цель" },
  { path: "/why", id: "why", num: "04", label: "Угрозы" },
  { path: "/how", id: "how", num: "05", label: "Миссия" },
  { path: "/impact", id: "impact", num: "06", label: "Финал" },
];

export function chapterIndex(path) {
  return CHAPTERS.findIndex((c) => c.path === path);
}
