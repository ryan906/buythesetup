# BuyTheSetup

Edit setups.json and run `node build.mjs && node check.mjs` with Node 20+. Commit the generated docs folder along with the sources. CSS and browser JavaScript live in docs. GitHub Pages serves main /docs at https://buythesetup.com. Keep guide and item positions stable for existing local bookmarks and checklists.

## Amazon US

After adding the domain in Associates, put your issued public US tag into trackingId in amazon.json. Never add credentials. The generator adds link and site disclosures together with tracking. Empty trackingId leaves all links untagged. Run the build and checks above and review both a photo marker and an in-page link before pushing.

For guide-level reporting, create distinct tracking IDs in Associates and optionally map setupTags from guide slug to issued tag. Unmapped guides use trackingId. Compare clicks, ordered items and commissions by tag using the same dates. Compare earnings per click alongside total earnings before prioritizing a new guide. No visitor identifiers or analytics beacons are used.

Products maps each slug/item.key to a ten-character US ASIN. If a listing changes, check its model, variant and pack size. Remove the mapping for a search fallback and update item.name, item.note and item.query to match. No prices or availability are inferred.

## Guide assets and Google discovery

Append new guides to setups.json and pins.json. Add a matching title layout to render-pins.cjs. Run `node render-pins.cjs` with sharp 0.35.6 available to rebuild the 1000 × 1500 JPEGs from the clean scene images. The image credit is “Concept”. Commit the JPEGs. The site build and checks do not need sharp.

Keep the Google Search Console verification HTML file under docs when publishing. The sitemap at https://buythesetup.com/sitemap.xml includes the canonical pages and guide images. Check indexing, search terms and landing pages for the HTTPS property in Search Console. Compare Amazon Associates clicks, orders and commissions over the same period.
