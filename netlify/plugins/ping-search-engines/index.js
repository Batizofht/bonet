/**
 * Sends the site's pages to IndexNow once a deploy is live.
 *
 * It runs on onSuccess, not during the build: the engines check ownership by
 * fetching the key file from the site, and the sitemap they read has to be the
 * new one. During the build both would still be the previous deploy's.
 */
const { execFile } = require("child_process");
const path = require("path");
const { promisify } = require("util");

const run = promisify(execFile);

module.exports = {
  async onSuccess({ utils }) {
    const script = path.join(process.cwd(), "scripts", "ping-search-engines.js");

    try {
      const { stdout, stderr } = await run(process.execPath, [script], {
        env: process.env,
        timeout: 120_000,
      });
      console.log(stdout);
      if (stderr) console.log(stderr);
    } catch (error) {
      // Never fail a deploy because a search engine could not be reached.
      utils.status.show({
        title: "Search engine ping skipped",
        summary: error.message,
      });
    }
  },
};
