/* ==========================================================================
   Site-wide feature flags.
   ========================================================================== */

/**
 * Show the AI model's product name ("Neeli") on the site.
 * When false, every mention reads "our AI model" instead.
 */
export const USE_NEELI_NAME = true;

/** The model name for running copy, e.g. "Neeli runs on Project E." */
export const MODEL_NAME = USE_NEELI_NAME ? "Neeli" : "our AI model";

/** Same, capitalised for the start of a sentence. */
export const MODEL_NAME_START = USE_NEELI_NAME ? "Neeli" : "Our AI model";

/** The base page title. Page titles read "Page | Orbtrix Space". */
export const SITE_TITLE = "Orbtrix Space";
export const HOME_TITLE = "Orbtrix Space | Every orbit. Every planet. Absolute autonomy.";
export const SITE_DESCRIPTION =
  "Orbtrix builds connected intelligence for space. Our AI runs on a constellation of relay and compute satellites so any satellite can make decisions in orbit.";
