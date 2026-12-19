import type { ReactNode } from 'react';
import Footer from '@theme-original/Footer';
import { useLocation } from '@docusaurus/router';

import MoreFromZaions from '@site/src/components/MoreFromZaions';

/** The theme footer, with "More from Zaions" above it on every page except the list itself (owner decision 2026-12-18). */
export default function FooterWrapper(): ReactNode {
  const { pathname } = useLocation();
  const onList = /\/ecosystem\/?$/.test(pathname);
  return (
    <>
      {onList ? null : <MoreFromZaions />}
      <Footer />
    </>
  );
}
