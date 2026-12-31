/**
 * Pages held back from the public site.
 *
 * While a path is listed here the page can be opened by its address but it
 * tells search engines not to index it, and it is left out of the menu,
 * footer, sitemap and llms.txt. To publish a page: delete its line and deploy.
 *
 * Empty since 31 December 2026, when the work permits and employer of record
 * pages were published.
 */
export const PENDING_REVIEW: string[] = [];

export const isPendingReview = (path: string) => PENDING_REVIEW.includes(path);
