import W from '@words/lists.json';

/**
 * The feed page's words. They are in `src/words/<locale>/lists.json`. "Updated {updated_date}" lives in the page itself, because its date is a `<time>` element. The * The sitemap page reads the title and meta description for the feed's own card.
 *
 * @param withPosts - whether the blog has posts, which then share the list with the docs pages
 * @returns the page's words
 */
export function feedWords(withPosts = false) {
  return {
    title: W['feed.title'],
    headTitle: W['feed.head.title'],
    metaDescription: W['feed.meta.description'],
    ...(withPosts && {
      metaDescription: W['feed.meta.description.with_posts'],
    }),
    intro: W['feed.intro'],
    ...(withPosts && {
      intro: W['feed.intro.with_posts'],
    }),
    rssHeading: W['feed.rss.heading'],
    rssBody: W['feed.rss.body'],
    rssLinkLabel: W['feed.rss.link_label'],
    copy: W['feed.copy'],
    copied: W['feed.copied'],
    copyFailed: W['feed.copy_failed'],
    updated: W['feed.item.updated'],
    read: W['feed.item.read'],
    emptyTitle: W['feed.empty.title'],
    emptyBody: W['feed.empty.body'],
  };
}
