import '@site/src/lib/codeLanguages';

import Content from '@theme-original/CodeBlock/Content';
import type { ComponentProps, ReactNode } from 'react';

/** A code sample, which brings its own colouring rules: no page without code carries them. */
export default function CodeBlockContent(props: ComponentProps<typeof Content>): ReactNode {
  return <Content {...props} />;
}
