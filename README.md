# Hornbill Adventures

The website of Hornbill Adventures, an adventure park near Kushalnagar in Coorg. It is a fast, static site: one film-like ride through the park that follows the scroll, a planner that writes the booking message, and a page for each game. Bookings go to WhatsApp or a phone call.

## Build

You need Node 18 or newer. There are no packages to install.

```
node build.mjs
```

The finished site is in `dist/`. Any web server can host that folder as it is.

## Change the facts

Everything a visitor might need changed sits in two files.

| What | Where |
| --- | --- |
| Phone, WhatsApp number, prices, Google rating, Instagram, map link, site address | `site.config.json` |
| Games, common questions, places around the park, opening hours | `src/data.mjs` |

Each game has a `price`, how many people that price is `for`, and what it `includes`. Change them there and the price board, the game pages, the planner, the Kannada page and the search data follow. The planner rounds up: a price for 2 is counted 3 times for 5 people. A price left as `null` shows "Ask the price on WhatsApp".

Update `rating` by hand from the Google Maps listing now and then, with the day you read it.

## Go live

1. Put the final address in `site.config.json` as `"url": "https://..."`. This adds the canonical links, the share picture address and `sitemap.xml`. Until then they are left out on purpose, so that a test address is never indexed as the real one.
2. **Cloudflare:** connect this repository, set the build command to `node build.mjs`, and deploy with `npx wrangler deploy`. `wrangler.jsonc` is ready, and the site stays inside the free plan's limits.
   **Your own server:** run the build and copy `dist/` to the web root. Serve `404.html` for missing pages, and turn on gzip or Brotli. `dist/_headers` lists the caching that works well.
3. Add the site in Google Search Console, put its code in `googleSiteVerification`, build again and submit `sitemap.xml`.
4. Optional: put a Cloudflare Web Analytics token in `cloudflareAnalyticsToken`. It counts visits without cookies.

## The temporary copy on GitHub Pages

`.github/workflows/pages.yml` builds the site and publishes it to GitHub Pages on every push to `main`. It needs **Settings > Pages > Source: GitHub Actions**. That copy tells search engines to skip it, so the final address can rank without a double.

To move to Vercel or Cloudflare later:

1. Put the final address in `site.config.json` as `"url"`.
2. **Vercel:** import this repository, framework preset **Other**, build command `node build.mjs`, output directory `dist`. Vercel doesn't read `dist/_headers`, so copy the caching rules into a `vercel.json`.
   **Cloudflare:** follow step 2 of "Go live" above.
3. Open the new address and check a few pages, a booking button and a missing page.
4. Turn the old copy off: **Settings > Pages**, then **Unpublish site** in the menu beside the address. Delete `.github/workflows/pages.yml` too, or the next push publishes it again.

## How it is made

| Part | File |
| --- | --- |
| Pages and wording | `src/pages.mjs` |
| Page frame, search data, head tags | `src/layout.mjs` |
| Look | `src/assets/style.css` |
| The film behind the page | `src/assets/film.js` |
| Planner, map, weather buttons | `src/assets/app.js` |
| Film frames, motion maps, hornbill | `public/ride/` |

The film is one camera flight of 169 steps in two shapes, wide (`l`) and tall (`p`). `lh` and `ph` hold the same pictures in full size, and one of them fades in whenever scrolling rests. Pictures are fetched only as the visitor gets near them. Odd steps may be missing from a folder's end: the build notes how far they go, and the player fills the gaps. `flow-*.bin` holds how each part of the picture moves from one frame to the next, so the player can draw the steps in between at the full speed of the screen. The hornbill, the mist and the rain are drawn live on top.

Visitors who ask for reduced motion, or who have data saver on, get still pictures instead of the film. Without JavaScript the pages still read and link properly.

## Credits

See `NOTICE.md`.
