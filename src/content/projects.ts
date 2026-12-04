import type { Text } from "./categories";

/**
 * Real jobs, one entry per project (= one post or carousel), best first and categories mixed.
 * They feed the Projects page (tiles + a filter per category), the home "Recent work" (first 3
 * or 6) and the gallery on each category page (all photos of that category's projects).
 *
 * Mobileri Çollaku: the doors in their Instagram posts (2024-2026) and two Google Maps photos,
 * one entry per post. Dates decoded from the post IDs; no post names a place, so area is null.
 * Fields:
 * - photos: files in public/photos/projects/ (cover first; the lightbox shows them all).
 * - category: the slug of one category in src/content/categories.ts.
 * - area: neighbourhood or town ONLY if the post says it ("Kombinat", "Durrës"), else null.
 * - date: month and year of the post ("Mars 2026" / "March 2026"), or null.
 * - alt: what is visible, plainly (one per photo, same order).
 * - href + source: the post itself (linked from the lightbox), or null.
 * - render: true for 3D renders (captioned "Projekt 3D", never passed off as a finished room).
 */
export type Project = {
  photos: string[];
  alt: Text[];
  category: string;
  area: Text | null;
  date: Text | null;
  href: string | null;
  source: "instagram" | "facebook" | "tiktok" | null;
  render?: boolean;
  /** Focal point of the cover for the tile crop, e.g. "50% 30%". */
  focus?: string;
};

export const projects: Project[] = [
  {
    photos: ["/photos/projects/Db7upGVNDhq.webp"],
    alt: [{ sq: "Derë kafe me dy kanate, panele të harkuara dhe dritare sipër, në hyrjen e një shtëpie", en: "A brown double-leaf door with arched panels and a window above, at the entrance of a house" }],
    category: "dyer-me-dy-kanate",
    area: null,
    date: { sq: "Gusht 2026", en: "August 2026" },
    href: "https://www.instagram.com/p/Db7upGVNDhq/",
    source: "instagram",
  },
  {
    photos: ["/photos/projects/DLiHDFvtzqg.webp"],
    alt: [{ sq: "Derë e jashtme antracit me vija çeliku dhe dorezë të gjatë vertikale", en: "An anthracite entrance door with steel lines and a long vertical handle" }],
    category: "dyer-te-jashtme",
    area: null,
    date: { sq: "Qershor 2025", en: "June 2025" },
    href: "https://www.instagram.com/p/DLiHDFvtzqg/",
    source: "instagram",
  },
  {
    photos: ["/photos/work/door-denhwqpnp5.webp"],
    alt: [{ sq: "Dyer të bardha të brendshme në një korridor me ndriçim në tavan", en: "White interior doors in a hallway with ceiling lights" }],
    category: "dyer-te-brendshme",
    area: null,
    date: { sq: "Janar 2025", en: "January 2025" },
    href: "https://www.instagram.com/p/DEnhWQPNp5R/",
    source: "instagram",
  },
  {
    photos: ["/photos/projects/C-k2bbxtL42.webp"],
    alt: [{ sq: "Derë e jashtme e bardhë me vija çeliku dhe dorezë të gjatë", en: "A white entrance door with steel lines and a long handle" }],
    category: "dyer-te-jashtme",
    area: null,
    date: { sq: "Gusht 2024", en: "August 2024" },
    href: "https://www.instagram.com/p/C-k2bbxtL42/",
    source: "instagram",
  },
  {
    photos: ["/photos/projects/DFVuBGZtrB4.webp"],
    alt: [{ sq: "Derë gri me dy kanate dhe vija në ngjyrë ari", en: "A grey double-leaf door with gold-coloured lines" }],
    category: "dyer-me-dy-kanate",
    area: null,
    date: { sq: "Janar 2025", en: "January 2025" },
    href: "https://www.instagram.com/p/DFVuBGZtrB4/",
    source: "instagram",
  },
  {
    photos: ["/photos/work/door-decohsgnrl.webp"],
    alt: [{ sq: "Derë e bardhë e brendshme me panel, pranë një muri me pllaka me pamje mermeri", en: "A white panelled interior door beside a wall with marble-look tiles" }],
    category: "dyer-te-brendshme",
    area: null,
    date: { sq: "Janar 2025", en: "January 2025" },
    href: "https://www.instagram.com/p/DEcoHSGNRlI/",
    source: "instagram",
  },
  {
    photos: ["/photos/projects/DYxT3Vnjdth.webp"],
    alt: [{ sq: "Derë e jashtme antracit e hapur, me kornizën dhe bravat të dukshme", en: "An anthracite entrance door standing open, with the frame and locks in view" }],
    category: "dyer-te-jashtme",
    area: null,
    date: { sq: "Maj 2026", en: "May 2026" },
    href: "https://www.instagram.com/p/DYxT3Vnjdth/",
    source: "instagram",
  },
  {
    photos: ["/photos/projects/DIJ14vFN2dc.webp"],
    alt: [{ sq: "Derë e bardhë me dy kanate dhe dritare sipër", en: "A white double-leaf door with a window above" }],
    category: "dyer-me-dy-kanate",
    area: null,
    date: { sq: "Prill 2025", en: "April 2025" },
    href: "https://www.instagram.com/p/DIJ14vFN2dc/",
    source: "instagram",
  },
  {
    photos: ["/photos/work/door-dwkj8iyjv.webp"],
    alt: [{ sq: "Dy dyer të brendshme në ngjyrë krem në një korridor me mure të bardha", en: "Two cream interior doors in a hallway with white walls" }],
    category: "dyer-te-brendshme",
    area: null,
    date: { sq: "Mars 2026", en: "March 2026" },
    href: "https://www.instagram.com/p/DWKJ8IYjV-_/",
    source: "instagram",
  },
  {
    photos: ["/photos/projects/Db2sqqXjYf9.webp"],
    alt: [{ sq: "Derë e jashtme kafe e errët me vija çeliku dhe dorezë të gjatë", en: "A dark brown entrance door with steel lines and a long handle" }],
    category: "dyer-te-jashtme",
    area: null,
    date: { sq: "Gusht 2026", en: "August 2026" },
    href: "https://www.instagram.com/p/Db2sqqXjYf9/",
    source: "instagram",
  },
  {
    photos: ["/photos/projects/DWM1I7CDQnx.webp"],
    alt: [{ sq: "Derë e jashtme gri e çelët me dorezë të gjatë dhe vija çeliku", en: "A light grey entrance door with a long handle and steel lines" }],
    category: "dyer-te-jashtme",
    area: null,
    date: { sq: "Mars 2026", en: "March 2026" },
    href: "https://www.instagram.com/p/DWM1I7CDQnx/",
    source: "instagram",
  },
  {
    photos: ["/photos/work/door-dwpdrqydtq.webp"],
    alt: [{ sq: "Derë e bardhë e brendshme pranë një dere të bardhë hyrjeje", en: "A white interior door next to a white entrance door" }],
    category: "dyer-te-brendshme",
    area: null,
    date: { sq: "Mars 2026", en: "March 2026" },
    href: "https://www.instagram.com/p/DWPdRQyDTQU/",
    source: "instagram",
  },
  {
    photos: ["/photos/work/door-dlcqtonnjt.webp"],
    alt: [{ sq: "Derë e jashtme e bardhë me vija të errëta, në dritën e diellit", en: "A white entrance door with dark lines, in sunlight" }],
    category: "dyer-te-jashtme",
    area: null,
    date: { sq: "Qershor 2025", en: "June 2025" },
    href: "https://www.instagram.com/p/DLCQ-toNnjt/",
    source: "instagram",
  },
  {
    photos: ["/photos/work/door-dyyurmjxt6.webp"],
    alt: [{ sq: "Derë e bardhë me motiv gjeometrik në reliev", en: "A white door with a raised geometric pattern" }],
    category: "dyer-te-jashtme",
    area: null,
    date: { sq: "Maj 2026", en: "May 2026" },
    href: "https://www.instagram.com/p/DYyu-rMjXt6/",
    source: "instagram",
  },
  {
    photos: ["/photos/work/door-cng2rmt99m.webp"],
    alt: [{ sq: "Derë e bardhë me panele në shkallët e një pallati", en: "A white panelled door on the staircase of an apartment block" }],
    category: "dyer-te-jashtme",
    area: null,
    date: { sq: "Shtator 2024", en: "September 2024" },
    href: "https://www.instagram.com/p/C_nG2rmt99M/",
    source: "instagram",
  },
  {
    photos: ["/photos/work/door-installed-gm4.webp"],
    alt: [{ sq: "Derë e jashtme e bardhë me kornizë të zezë dhe vija horizontale", en: "A white entrance door with a black frame and horizontal lines" }],
    category: "dyer-te-jashtme",
    area: null,
    date: null,
    // Google Maps listing photo (owner upload).
    href: null,
    source: null,
  },
  {
    photos: ["/photos/work/door-installed-gm5.webp"],
    alt: [{ sq: "Derë e jashtme antracit me dorezë të gjatë të zezë", en: "An anthracite entrance door with a long black handle" }],
    category: "dyer-te-jashtme",
    area: null,
    date: null,
    // Google Maps listing photo (owner upload).
    href: null,
    source: null,
  },
];

export function projectsFor(category: string) {
  return projects.filter((p) => p.category === category);
}
