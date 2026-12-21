import { translate } from '@docusaurus/Translate';

/**
 * The feed page's words. Each goes through Docusaurus's `translate`, so a second locale needs a translation file and
 * no edit here. "Updated {updated_date}" lives in the page itself, because its date is a `<time>` element. The
 * sitemap page reads the title and meta description for the feed's own card.
 *
 * @param withPosts - whether the blog has posts, which then share the list with the docs pages
 * @returns the page's words
 */
export function feedWords(withPosts = false) {
  return {
    title: translate({ id: 'docs.feed.title', message: 'Feed' }),
    headTitle: translate({ id: 'docs.feed.head.title', message: 'HabitForge docs feed, newest change first' }),
    metaDescription: translate({
      id: 'docs.feed.meta.description',
      message:
        'Every HabitForge docs page, newest change first, with the day its words last changed and the RSS link to paste into your own feed-reader app.',
    }),
    ...(withPosts && {
      metaDescription: translate({
        id: 'docs.feed.meta.description.with_posts',
        message:
          'Every HabitForge docs page and blog post, newest first, with the day each changed or went out and the RSS link to paste into your own feed-reader app.',
      }),
    }),
    intro: translate({
      id: 'docs.feed.intro',
      message: 'Every HabitForge docs page, with the day its words last changed, newest first.',
    }),
    ...(withPosts && {
      intro: translate({
        id: 'docs.feed.intro.with_posts',
        message: 'Every HabitForge docs page, with the day its words last changed, and every blog post on the day it was published, newest first.',
      }),
    }),
    rssHeading: translate({ id: 'docs.feed.rss.heading', message: 'Follow by RSS' }),
    rssBody: translate({
      id: 'docs.feed.rss.body',
      message:
        'RSS is a plain list that feed-reader apps check for you. Copy the link below into yours, and a changed docs page shows up there on its own. It lists the same pages as this one.',
    }),
    rssLinkLabel: translate({ id: 'docs.feed.rss.link_label', message: 'RSS link' }),
    copy: translate({ id: 'docs.feed.copy', message: 'Copy link' }),
    copied: translate({ id: 'docs.feed.copied', message: 'Copied' }),
    copyFailed: translate({
      id: 'docs.feed.copy_failed',
      message: 'Couldn’t copy. The link is selected, so copy it yourself.',
    }),
    read: translate({ id: 'docs.feed.item.read', message: 'Read the page' }),
    emptyTitle: translate({ id: 'docs.feed.empty.title', message: 'No pages yet' }),
    emptyBody: translate({
      id: 'docs.feed.empty.body',
      message: 'The first one shows up here, and in your feed reader, when it is published.',
    }),
  };
}
