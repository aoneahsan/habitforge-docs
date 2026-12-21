import { translate } from '@docusaurus/Translate';

/**
 * The sitemap page's words. Each goes through Docusaurus's `translate`, so a second locale needs a translation file
 * and no edit here. Count messages are one plural message each (`one|other`). A category group's heading is the
 * category's own sidebar label.
 *
 * @param withPosts - whether the blog has posts, which feed.xml then carries beside the docs pages
 * @returns the page's words
 */
export function sitemapWords(withPosts = false) {
  return {
    title: translate({ id: 'docs.sitemap.title', message: 'Sitemap' }),
    headTitle: translate({ id: 'docs.sitemap.head.title', message: 'Every page of the HabitForge docs' }),
    metaDescription: translate({
      id: 'docs.sitemap.meta.description',
      message:
        'Every page of the HabitForge docs in one place, grouped as the sidebar groups them and searchable: habits, features, the apps, moving over and the reference.',
    }),
    intro: translate({
      id: 'docs.sitemap.intro',
      message: 'Every page of the HabitForge docs, grouped as the sidebar groups them, and searchable.',
    }),
    filesLabel: translate({ id: 'docs.sitemap.files.label', message: 'Files for machines' }),
    sitemapXml: {
      label: translate({ id: 'docs.sitemap.file.sitemap_xml.label', message: 'sitemap.xml' }),
      hint: translate({
        id: 'docs.sitemap.file.sitemap_xml.hint',
        message: 'The same list, in the format search engines read.',
      }),
    },
    feedXml: {
      label: translate({ id: 'docs.sitemap.file.feed_xml.label', message: 'feed.xml' }),
      hint: withPosts
        ? translate({
            id: 'docs.sitemap.file.feed_xml.hint.with_posts',
            message: 'Changed docs pages and blog posts, newest first, for your feed-reader app.',
          })
        : translate({
            id: 'docs.sitemap.file.feed_xml.hint',
            message: 'Changed docs pages, newest first, for your feed-reader app.',
          }),
    },
    llms: {
      label: translate({ id: 'docs.sitemap.file.llms.label', message: 'llms.txt' }),
      hint: translate({
        id: 'docs.sitemap.file.llms.hint',
        message: 'A plain-text summary of the docs for AI assistants, with a link to every page.',
      }),
    },
    pricing: {
      label: translate({ id: 'docs.sitemap.file.pricing.label', message: 'pricing.md' }),
      hint: translate({ id: 'docs.sitemap.file.pricing.hint', message: 'The HabitForge plans, as plain Markdown.' }),
    },
    searchLabel: translate({ id: 'docs.sitemap.search.label', message: 'Search pages' }),
    searchPlaceholder: translate({ id: 'docs.sitemap.search.placeholder', message: 'Try “streak” or “offline”' }),
    count: translate({ id: 'docs.sitemap.search.count', message: '1 page|{count} pages' }),
    countQuery: translate({
      id: 'docs.sitemap.search.count_query',
      message: '1 page matches “{query}”|{count} pages match “{query}”',
    }),
    groupDocs: translate({ id: 'docs.sitemap.group.docs', message: 'Start here' }),
    groupSite: translate({ id: 'docs.sitemap.group.site', message: 'This site' }),
    about: {
      title: translate({ id: 'docs.sitemap.about.title', message: 'About the developer' }),
      description: translate({
        id: 'docs.sitemap.about.description',
        message: 'Who builds HabitForge, where the rope came from, and the dates the app grew by.',
      }),
    },
    emptyTitle: translate({ id: 'docs.sitemap.empty.title', message: 'No pages match “{query}”' }),
    emptyBody: translate({
      id: 'docs.sitemap.empty.body',
      message: 'Try a shorter word, or clear the search to see every page.',
    }),
    emptyAction: translate({ id: 'docs.sitemap.empty.action', message: 'Clear search' }),
  };
}
