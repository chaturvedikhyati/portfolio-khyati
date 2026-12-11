import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Evaluated at build time. Add public/images/khyati-portrait.jpg and rebuild
 * and the frames switch from the monogram fallback to the photo.
 */
export const portraitExists = existsSync(
  join(process.cwd(), "public", "images", "khyati-portrait.jpg"),
);
