import { Prism } from 'prism-react-renderer';
import prismIncludeLanguages from '@theme/prism-include-languages';

/* The languages that code samples are coloured in. The classic theme adds them on every page; here they are added by
   the code block itself (src/theme/CodeBlock/Content), so a page with no code neither loads nor runs them. */
prismIncludeLanguages(Prism);
