/**
 * Pages written but waiting for management to approve the text.
 *
 * While a path is listed here the page can be opened by its address (so it
 * can be read and reviewed on the real site) but it tells search engines not
 * to index it, and it is left out of the menu, footer, sitemap and llms.txt.
 *
 * To publish a page: delete its line and deploy.
 */
export const PENDING_REVIEW: string[] = [
  "/work-permits-rwanda",
  "/employer-of-record-rwanda",
];

export const isPendingReview = (path: string) => PENDING_REVIEW.includes(path);
