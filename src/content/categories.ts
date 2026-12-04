import type { Locale } from "@/i18n/config";

/**
 * Product categories. Each one gets its own page at /[lang]/products/[slug], a tile on the home
 * and Products pages, a choice in the quote form and a filter on the Projects page.
 *
 * Mobileri Çollaku sells doors (Instagram bio: "Dyer të jashtme (shumicë & pakicë)"); every
 * post is a door, so the categories are the three kinds of door in their posts, most shown first.
 * Options and FAQs stay empty: the store states no sizes, materials, security class or terms.
 * TODO(client): door types, materials, origin, standard sizes vs made to measure, fitting.
 * The page gallery is built from the projects with this category (src/content/projects.ts) plus
 * `gallery` below (the store's studio photos of single models).
 */
export type Text = { sq: string; en: string };
type List = { sq: string[]; en: string[] };

export type Category = {
  /** URL segment: lowercase Albanian, hyphens ("kuzhina", "dhoma-gjumi"). */
  slug: string;
  /** Plural name: tile, H1, filter chip, form choice ("Kuzhina" / "Kitchens"). */
  title: Text;
  /** Singular, for one project's caption ("Kuzhinë, Astir" / "Kitchen, Astir"). */
  item: Text;
  /** <title> and description lead: the search phrase ("Kuzhina me porosi në Tiranë"). */
  seoTitle: Text;
  /** One line under the tile (4-10 words). */
  short: Text;
  /** One or two sentences under the H1, from facts. */
  intro: Text;
  /** Tile and page-opening photo (landscape 4:3 preferred; portrait works). */
  photo: string;
  photoAlt: Text;
  /** Focal point for the crop, e.g. "50% 60%". */
  focus?: string;
  /** "You choose": what the customer picks, ONLY as the store states it. Empty hides the block. */
  options: { k: Text; v: Text }[];
  /** "What to send us": overrides the dictionary's three generic items for this category. */
  send?: List;
  /** Extra photos besides the category's projects (e.g. showroom displays of this category). */
  gallery: { src: string; alt: Text; focus?: string }[];
  /** Only questions with a known answer; fewer than 3 hides the block. */
  faqs: { q: Text; a: Text }[];
};

const send = {
  sq: [
    "Një foto të hyrjes ose të vendit ku do të vendoset dera",
    "Përmasat e hapësirës: gjerësinë dhe lartësinë (ose të derës që keni tani)",
    "Ngjyrën ose modelin që ju pëlqen, edhe një foto nga faqja jonë",
  ],
  en: [
    "A photo of the entrance or the place where the door will go",
    "The size of the opening: width and height (or of the door you have now)",
    "The colour or model you like, even a photo from our page",
  ],
};

const studio = (file: string, sq: string, en: string) => ({ src: `/photos/work/${file}`, alt: { sq: `${sq}, foto studioje`, en: `${en}, studio photo` } });

export const categories: Category[] = [
  {
    slug: "dyer-te-jashtme",
    title: { sq: "Dyer të jashtme", en: "Entrance doors" },
    item: { sq: "Derë e jashtme", en: "Entrance door" },
    seoTitle: { sq: "Dyer të jashtme dhe të blinduara në Tiranë", en: "Entrance and security doors in Tirana" },
    short: { sq: "Dyer hyrjeje të blinduara, në ngjyra druri, antracit, kafe ose të bardha.", en: "Security entrance doors in wood looks, anthracite, brown or white." },
    intro: {
      sq: "Dyer hyrjeje të blinduara për banesa dhe vila: me pamje druri, antracit, kafe ose të bardha, me vija çeliku dhe doreza të gjata. Me shumicë dhe pakicë.",
      en: "Security entrance doors for apartments and villas: in wood looks, anthracite, brown or white, with steel lines and long pull handles. Wholesale and retail.",
    },
    photo: "/photos/projects/DYxT3Vnjdth.webp",
    photoAlt: { sq: "Derë e jashtme antracit e hapur, me kornizën dhe bravat të dukshme", en: "An anthracite entrance door standing open, with the frame and locks in view" },
    options: [],
    send,
    gallery: [
      studio("door-cnyis9nety.webp", "Derë e jashtme me pamje druri dhe vija të zeza diagonale", "An entrance door with a wood look and diagonal black lines"),
      studio("door-cdhbkrts7u.webp", "Derë e jashtme me pamje druri, shirit gri me vija dhe dorezë të gjatë", "An entrance door with a wood look, a grey ribbed strip and a long handle"),
      studio("door-studio-gm1.webp", "Derë e jashtme kafe me panele të zbukuruara", "A brown entrance door with decorative panels"),
      studio("door-cz2pgnu1b.webp", "Derë me pamje druri, vija horizontale dhe shirit të zi vertikal", "A door with a wood look, horizontal lines and a black vertical strip"),
      studio("door-studio-gm2.webp", "Derë e bardhë me panele dhe hapje për letra", "A white panelled door with a letter slot"),
    ],
    faqs: [],
  },
  {
    slug: "dyer-me-dy-kanate",
    title: { sq: "Dyer me dy kanate", en: "Double-leaf doors" },
    item: { sq: "Derë me dy kanate", en: "Double-leaf door" },
    seoTitle: { sq: "Dyer hyrjeje me dy kanate në Tiranë", en: "Double-leaf entrance doors in Tirana" },
    short: { sq: "Për hyrje më të gjera, me ose pa dritare sipër.", en: "For wider entrances, with or without a window above." },
    intro: {
      sq: "Dyer hyrjeje me dy kanate, me dritare sipër ose pa të: klasike kafe me panele, gri me vija ose të bardha.",
      en: "Double-leaf entrance doors, with or without a window above: classic brown with panels, grey with lines, or white.",
    },
    photo: "/photos/projects/DIJ14vFN2dc.webp",
    photoAlt: { sq: "Derë e bardhë me dy kanate dhe dritare sipër", en: "A white double-leaf door with a window above" },
    options: [],
    send,
    gallery: [],
    faqs: [],
  },
  {
    slug: "dyer-te-brendshme",
    title: { sq: "Dyer të brendshme", en: "Interior doors" },
    item: { sq: "Derë e brendshme", en: "Interior door" },
    seoTitle: { sq: "Dyer të brendshme për banesa në Tiranë", en: "Interior doors for apartments in Tirana" },
    short: { sq: "Dyer të bardha dhe krem për dhomat e banesës.", en: "White and cream doors for the rooms of your home." },
    intro: {
      sq: "Dyer të brendshme për dhomat e banesës, të bardha ose krem, me panele ose të lëmuara, siç i shihni në punimet tona.",
      en: "Interior doors for the rooms of your home, white or cream, panelled or flush, as you see them in our work.",
    },
    photo: "/photos/work/door-dwkj8iyjv.webp",
    photoAlt: { sq: "Dy dyer të brendshme në ngjyrë krem në një korridor me mure të bardha", en: "Two cream interior doors in a hallway with white walls" },
    options: [],
    send,
    gallery: [],
    faqs: [],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function categoryTitle(slug: string, locale: Locale) {
  return getCategory(slug)?.title[locale] ?? slug;
}
