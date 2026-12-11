/** Site-wide settings that are not part of the CV. */

export const adsense = {
  /** Loads the Google AdSense script in the `<head>` of every page except the 404 page. */
  enabled: true,
  /** Publisher ID (`ca-pub-` and digits). `public/ads.txt` must list the same ID, as `pub-…`. */
  client: 'ca-pub-5311181282559050',
};

if (adsense.enabled && !/^ca-pub-\d+$/.test(adsense.client)) {
  throw new Error(
    `src/data/site.ts: adsense.client must look like "ca-pub-1234567890123456", not "${adsense.client}".`,
  );
}
