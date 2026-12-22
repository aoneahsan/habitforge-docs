import type { ReactNode } from 'react';
import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';

import LanguageControl from '@site/src/components/LanguageControl';

/** The globe. The phone drawer draws the bar's items again with `mobile`; the globe is already in the bar there. */
function BarLanguage({ mobile = false }: { readonly mobile?: boolean }): ReactNode {
  return mobile ? null : <LanguageControl place="bar" />;
}

export default { ...ComponentTypes, 'custom-language': BarLanguage };
