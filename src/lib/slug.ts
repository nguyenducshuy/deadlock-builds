/** Đường dẫn chữ của tướng: "Lady Geist" → "lady-geist", "Mo & Krill" → "mo-krill" */
export const heroSlug = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const heroPath = (name: string) => `/heroes/${heroSlug(name)}`;
