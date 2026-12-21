import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';

import type { Run } from './content';

/**
 * A run list as the page shows it: strings as text, `{ to, label }` as links. Docusaurus gives an absolute address a
 * new tab with `noopener noreferrer` and no `nofollow`, so a link to the app or to Google Play stays followed.
 */
export function Runs({ runs }: { readonly runs: readonly Run[] }): ReactNode {
  return runs.map((run, index) =>
    typeof run === 'string' ? run : <Link key={`${run.to}-${String(index)}`} to={run.to}>{run.label}</Link>,
  );
}
