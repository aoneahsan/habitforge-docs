import SearchBar from '@theme-original/SearchBar';
import type { ComponentProps, ReactNode } from 'react';
import { SearchName } from '@site/src/lib/SearchName';

/** The plugin's own, with its field named in the page's language. */
export default function SearchBarNamed(props: ComponentProps<typeof SearchBar>): ReactNode {
  return (
    <SearchName>
      <SearchBar {...props} />
    </SearchName>
  );
}
