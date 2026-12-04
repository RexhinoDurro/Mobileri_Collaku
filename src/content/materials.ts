import type { Text } from "./categories";

/**
 * Materials and finishes, shown as a hairline list on the home, Products and category pages.
 *
 * Mobileri Çollaku names no materials publicly: empty, so the section disappears.
 * TODO(client): door materials (steel, panel, finish) as the store describes them.
 */
export type Material = { name: Text; text: Text; photo?: string; categories?: string[] };

export const materials: Material[] = [];

export function materialsFor(category?: string) {
  return materials.filter((m) => !category || !m.categories || m.categories.includes(category));
}
