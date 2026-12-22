import type { ComponentProps, ReactNode } from 'react';

/**
 * A guide's table. On a phone a wide one scrolls sideways inside the page, and without a tab stop of its own a
 * keyboard cannot reach the columns that are off to the side. The code blocks already work this way.
 */
export default function GuideTable(props: ComponentProps<'table'>): ReactNode {
  return <table tabIndex={0} {...props} />;
}
