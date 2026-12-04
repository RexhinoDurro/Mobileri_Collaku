/**
 * The moving strip under the home opening: brands or materials the store works with.
 *
 * Mobileri Çollaku names no brands: empty, the strip is off (config.sections.marquee = false).
 */
import type { Text } from "./categories";

export const marquee: { name: string; note: Text | null; logo: string | null }[] = [];
