/**
 * What the search box loads in place of `lunr-languages/wordcut` in Hindi.
 *
 * The search plugin gives every Indian language a Thai word splitter: 677 kB of Thai dictionary that the bundler cannot
 * read either. Hindi puts spaces between its words, and both the index and the search box already split it there; the
 * Hindi module only calls `init()`.
 */
export const init = (): void => {};

/** The text as one piece: nothing asks for more. */
export const cut = (text: string): string => text;
