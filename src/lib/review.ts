/**
 * Pages written but waiting for management to approve the text.
 *
 * While a path is listed here the page can be opened by its address (so it
 * can be read and reviewed on the real site) but it tells search engines not
 * to index it, and it is left out of the menu, footer, sitemap and llms.txt.
 *
 * To publish a page: delete its line and deploy.
 */
// Empty: the work permits and employer of record pages were published on
// 31 December 2026.
export const PENDING_REVIEW: string[] = [];

export const isPendingReview = (path: string) => PENDING_REVIEW.includes(path);
