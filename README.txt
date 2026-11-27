FuelUp v1.1.2
=============

A free nutrition, hydration and training log that runs as an installable web app (PWA). It has no paid APIs, no AI meal recognition, and no calorie or weight targets.

DEPLOY TO GITHUB PAGES
Upload the CONTENTS of this folder (not the ZIP, and not the parent folder) to your repository, keeping the vendor/ folder structure:

  index.html  core.js  sw.js  manifest.json  icon.png  icon512.png  README.txt  .nojekyll
  vendor/tesseract/  (5 scanner files + THIRD_PARTY_NOTICES.md + licenses/)

Total size is about 11 MB. That is well under GitHub Pages limits, and the largest file is 3.9 MB.

Then go to Settings > Pages > Deploy from branch > main / root. The app works at both https://<you>.github.io/ and https://<you>.github.io/<repo>/.

FIRST LAUNCH
Open the site once while online. About 3 seconds after loading, the app quietly downloads the label scanner (about 7 MB, once) so scanning also works offline. This step is skipped when Android "Data Saver" is on. In that case the scanner downloads the first time you scan while online.

RELEASING AN UPDATE
1. In sw.js, change CACHE to the new version (e.g. 'fuelup-v1.1.3').
2. In sw.js SHELL and in index.html, change core.js?v=1.1.2 to the same new version.
3. Optionally update the "Version" label in index.html.
4. Push. The next time a user opens the app online, it shows "Update available ... Reload".
Do NOT change OCR_CACHE unless you replace the files in vendor/tesseract/.

SAVED DATA
Records stay under the localStorage key "fuelup-v1", unchanged since v1.0. Older records automatically get unique IDs, and numbers saved as text are converted to numbers. Upgrades from v1.0 and v1.1.1 were tested with existing data. Export backups regularly. The app asks Chrome to protect its storage, but Chrome may refuse.

LABEL SCANNER
- Runs entirely on your phone using Tesseract.js 5.1.1, self-hosted. Photos never leave the device.
- Always check the filled-in values against the label. Uncertain readings are listed in the status message.
- "Less than 1 g" values are left blank on purpose. Enter them yourself if you want.
- Labels with two columns (per 100 g and per serving) are detected, and you are asked to enter values manually.
- Reads serving size, protein, carbs, fat and fiber.

BARCODE LOOKUP
Needs internet. Only the barcode number is sent to Open Food Facts, a free, open database. Some products, especially US products, are missing from it.

LICENSES
FuelUp's own code is yours. Third-party components are listed in vendor/tesseract/THIRD_PARTY_NOTICES.md, with license texts in vendor/tesseract/licenses/. All are permissive: Apache-2.0, MIT, BSD and similar.
