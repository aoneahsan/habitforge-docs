/**
 * How many results the search field lists. The search plugin's settings in `docusaurus.config.ts` read it here, and so does
 * the field: the plugin's own settings file would bring the whole search engine to every page for this one number, and
 * the engine only ever runs in its worker (`plugins/site-pages.ts`).
 */
export const searchResultLimits = 8;
