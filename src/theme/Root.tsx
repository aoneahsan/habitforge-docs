import type { ReactNode } from 'react';
/* The typeface of the page's script: `src/css/scripts/<locale>.css`, chosen by the build like the words. */
import '@script/face.css';

export default function Root({ children }: { readonly children: ReactNode }): ReactNode {
  return children;
}
