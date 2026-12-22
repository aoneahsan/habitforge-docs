import type { PrismTheme } from 'prism-react-renderer';
import { themes } from 'prism-react-renderer';

/**
 * The code blocks' colours. GitHub's and Dracula's hues, each darkened or lightened until it reads at 4.5 to 1 on
 * the block and on a highlighted line; as published, numbers and variables sat at 2.6.
 */
const READABLE: Record<string, string> = {
  '#999988': '#5f6368',
  '#e3116c': '#b80d57',
  '#36acaa': '#1a7070',
  '#00a4db': '#00688f',
  '#d73a49': '#b62433',
};

const DARK_COMMENT = '#8fa0d6';

export const lightCode: PrismTheme = {
  ...themes.github,
  styles: themes.github.styles.map(({ style, ...rest }) => ({
    ...rest,
    style: style.color && READABLE[style.color] ? { ...style, color: READABLE[style.color] } : style,
  })),
};

export const darkCode: PrismTheme = {
  ...themes.dracula,
  styles: themes.dracula.styles.map(({ types, style, ...rest }) => ({
    ...rest,
    types,
    style: types.includes('comment') ? { ...style, color: DARK_COMMENT } : style,
  })),
};
