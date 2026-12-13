# BuyTheSetup

Static guide site. Edit setups.json, header.html, footer.html or build.mjs, then run `node build.mjs` with Node 20+ and commit the generated docs folder with the sources. CSS and browser JavaScript are edited directly in docs. GitHub Pages serves main /docs at https://buythesetup.com.

## Amazon US

Once the domain is listed in Associates, set trackingId in amazon.json to the public US tracking tag. Leave it empty to serve ordinary search links. Never commit credentials. Optional products maps each exact slug/item name (for example, forest-office/Ultrawide monitor) to a verified ten-character ASIN. Unmapped items search Amazon by name. Rebuild, check the links and disclosures, and push to main. No product data or prices are fetched.
