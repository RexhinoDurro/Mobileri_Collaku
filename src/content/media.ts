import type { Text } from "./categories";

/**
 * Photos that are not category or project photos, in one place (Mobileri Çollaku: the store's
 * own Instagram and Google Maps photos, see /home/claude/mobileri/collaku/photos/MANIFEST.md).
 * Components read the real pixel size from src/content/photo-sizes.json and pick the frame.
 */
export type Photo = { src: string; alt: Text; focus?: string };

/** Home opening. Which variant shows is `config.hero` (src/content/config.ts). */
export const hero = {
  /** Instagram, August 2026: the cleanest door photo they have (portrait, shown 4:5). */
  photo: { src: "/photos/projects/Db2sqqXjYf9.webp", alt: { sq: "Derë e jashtme kafe e errët me vija çeliku dhe dorezë të gjatë, në hyrjen e një shtëpie", en: "A dark brown entrance door with steel lines and a long handle, at the entrance of a house" }, focus: "50% 50%" } as Photo,
  category: "dyer-te-jashtme" as string | null,
  /** Only for the "portraits" variant (not used: config.hero is "split"). */
  portraits: [
    { src: "/photos/projects/Db7upGVNDhq.webp", alt: { sq: "Derë kafe me dy kanate dhe dritare sipër", en: "A brown double-leaf door with a window above" } },
    { src: "/photos/projects/DLiHDFvtzqg.webp", alt: { sq: "Derë e jashtme antracit me vija çeliku", en: "An anthracite entrance door with steel lines" } },
    { src: "/photos/work/door-denhwqpnp5.webp", alt: { sq: "Dyer të bardha të brendshme në një korridor", en: "White interior doors in a hallway" } },
  ] as Photo[],
};

/** The shop. */
export const shop = {
  /**
   * No photo of the shop on Rruga e Dibrës exists online: null draws the showroom block as text
   * only (address, hours, phone, directions). TODO(client): a photo of the shop front or interior.
   */
  front: null as Photo | null,
  /** About page showroom photos: none yet (TODO(client)). */
  showroom: [] as Photo[],
  workshop: [] as Photo[],
};

/** No How-we-work page for this store (config.nav). */
export const processPhotos: (Photo | null)[] = [];

/** True when a photo is a stock placeholder (drives the "illustrative" notes). */
export function isStock(src: string) {
  return src.includes("/stock/");
}
