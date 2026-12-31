# lets-go-to-piff-website

Pitch website for the feature documentary *Let's Go To PIFF* by Vaas Media House.

A static site. Only changing a photo needs an extra step:

- `index.html`: page content
- `styles.css`: layout, colours and type (League Spartan for titles, Archivo Narrow for text)
- After changing `styles.css`, change the date in `styles.css?v=…` in `index.html`, so visitors get the new styles straight away instead of a saved copy
- `app.js`: menu, trailer, cast carousel and contact form
- `assets/`: frames from the official trailer, 1920×1080, one file per spot and none used twice. Each is named after where it appears, such as `hero.jpg` or `jerome.jpg`. The `bg-*.jpg` files are the faded backgrounds behind sections without a photo. The `team-*.jpg` files are the team portraits, 960×1200, shown in black and white by `styles.css`. To change a photo, upload a new one with the same name, then remake its fast copies (below), or visitors will keep seeing the old one.
- `assets/fast/`: small AVIF copies of the photos, which is what most visitors load. Browsers without AVIF get the full JPGs. To remake them: `npm install --no-save sharp`, then `node tools/make-fast-images.mjs` (add names, such as `hero jerome`, to redo only those).
- `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`: the site icon (browser tab and phone home screen), "PIFF" in League Spartan Bold and the site red on black
- `fonts/`: League Spartan and Archivo Narrow (both under the SIL Open Font License), served from the site itself

To preview it, serve the folder with any static web server, for example `python3 -m http.server`, and open http://localhost:8000.

## Contact form

Enquiries are emailed to info@vaasmediahouse.com through [Web3Forms](https://web3forms.com) (free plan: 250 messages a month). The access key in `WEB3FORMS_KEY` at the top of `app.js` decides where they go: it was created for that address, and it's safe to have in the page because it can only send there. To send enquiries somewhere else, create a new key at web3forms.com with the new address and replace the old one. `CONTACT_EMAIL` is only shown on the email buttons when sending fails.

Test the form on the live site (letsgotopiff.com), not the claude.ai preview: claude.ai blocks outside requests, so the form can't send from there.

If a message isn't sent, the form says why and shows two buttons, "Open in email app" and "Copy message", so the visitor can email it instead. It never opens the email app by itself.
