import A from '@theme-original/MDXComponents/A';
import type { ComponentProps, ReactNode } from 'react';

const ONE_FILE = 'pathname://';

/**
 * A guide's link. `pathname:///pricing.md` names a file that exists once, at the root of the site; the theme put the
 * page's language in front of it, and nine languages got a page that is not there.
 */
export default function GuideLink(props: ComponentProps<typeof A>): ReactNode {
  const { href, children } = props;
  if (href?.startsWith(ONE_FILE)) return <a href={href.slice(ONE_FILE.length)}>{children}</a>;
  return <A {...props} />;
}
