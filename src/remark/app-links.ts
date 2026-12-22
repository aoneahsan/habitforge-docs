/** Links from a doc to the app open it in the doc's language, so a translator copies a link as it stands. */
import { appUrl } from '../i18n/locales';
import { currentLocale } from '../i18n/node-words';

interface MdNode {
  readonly type: string;
  url?: string;
  readonly children?: readonly MdNode[];
}

export default function appLinks(): (tree: MdNode) => void {
  const locale = currentLocale();
  const visit = (node: MdNode): void => {
    if ((node.type === 'link' || node.type === 'definition') && node.url !== undefined) node.url = appUrl(node.url, locale);
    node.children?.forEach(visit);
  };
  return visit;
}
