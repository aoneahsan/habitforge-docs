import SearchPage from '@theme-original/SearchPage';
import type { ComponentProps, ReactNode } from 'react';
import { SearchName } from '@site/src/lib/SearchName';

/** The plugin's own, with its field named in the page's language. */
export default function SearchPageNamed(props: ComponentProps<typeof SearchPage>): ReactNode {
  return (
    <SearchName>
      <SearchPage {...props} />
    </SearchName>
  );
}
