import W from '@words/lists.json';

/**
 * The sitemap page's words. They are in `src/words/<locale>/lists.json`. Count messages are one plural message each (`one|other`). A category group's heading is the
 * category's own sidebar label.
 *
 * @param withPosts - whether the blog has posts, which feed.xml then carries beside the docs pages
 * @returns the page's words
 */
export function sitemapWords(withPosts = false) {
  return {
    title: W['sitemap.title'],
    headTitle: W['sitemap.head.title'],
    metaDescription: W['sitemap.meta.description'],
    intro: W['sitemap.intro'],
    filesLabel: W['sitemap.files.label'],
    sitemapXml: {
      label: W['sitemap.file.sitemap_xml.label'],
      hint: W['sitemap.file.sitemap_xml.hint'],
    },
    feedXml: {
      label: W['sitemap.file.feed_xml.label'],
      hint: withPosts
        ? W['sitemap.file.feed_xml.hint.with_posts']
        : W['sitemap.file.feed_xml.hint'],
    },
    llms: {
      label: W['sitemap.file.llms.label'],
      hint: W['sitemap.file.llms.hint'],
    },
    pricing: {
      label: W['sitemap.file.pricing.label'],
      hint: W['sitemap.file.pricing.hint'],
    },
    searchLabel: W['sitemap.search.label'],
    searchPlaceholder: W['sitemap.search.placeholder'],
    count: W['sitemap.search.count'],
    countQuery: W['sitemap.search.count_query'],
    groupDocs: W['sitemap.group.docs'],
    groupSite: W['sitemap.group.site'],
    about: {
      title: W['sitemap.about.title'],
      description: W['sitemap.about.description'],
    },
    emptyTitle: W['sitemap.empty.title'],
    emptyBody: W['sitemap.empty.body'],
    emptyAction: W['sitemap.empty.action'],
  };
}
