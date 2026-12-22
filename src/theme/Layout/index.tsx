import Layout from '@theme-original/Layout';
import { useLocation } from '@docusaurus/router';
import type { ComponentProps, ReactNode } from 'react';

/** The search plugin draws its page straight into the layout, so that page alone had no main region to jump to. */
export default function LayoutWithMain({ children, ...props }: ComponentProps<typeof Layout>): ReactNode {
  const { pathname } = useLocation();
  const isSearch = /\/search\/?$/.test(pathname);
  return <Layout {...props}>{isSearch ? <main>{children}</main> : children}</Layout>;
}
