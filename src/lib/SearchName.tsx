import { translate } from '@docusaurus/Translate';
import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

/**
 * The search plugin names its field "Search" in English in every language, and takes no setting for it. A screen
 * reader hears the page's own word instead.
 */
export function SearchName({ children }: { readonly children: ReactNode }): ReactNode {
  const box = useRef<HTMLDivElement>(null);
  const name = translate({ id: 'theme.SearchBar.label', message: 'Search' });
  useEffect(() => {
    for (const field of box.current?.querySelectorAll('input') ?? []) field.setAttribute('aria-label', name);
  }, [name]);
  return (
    <div ref={box} style={{ display: 'contents' }}>
      {children}
    </div>
  );
}
