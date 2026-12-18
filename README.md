# lets-go-to-piff-website

Pitch website for the feature documentary *Let's Go To PIFF* by Vaas Media House.

A static site with no build step:

- `index.html`: page content
- `styles.css`: layout, colours and type (League Spartan for titles, Archivo Narrow for text)
- `app.js`: menu, trailer, cast carousel and contact form
- `assets/`: frames from the official trailer, 1920×1080, one file per spot and none used twice. Each is named after where it appears, such as `hero.jpg` or `jerome.jpg`. The `bg-*.jpg` files are the faded backgrounds behind sections without a photo. To change a photo, upload a new one with the same name.

To preview it, serve the folder with any static web server, for example `python3 -m http.server`, and open http://localhost:8000.

## Contact form

Enquiries are emailed to the address in `CONTACT_EMAIL` at the top of `app.js`. They go through [FormSubmit](https://formsubmit.co), which needs no account. The first enquiry sent from the live site makes FormSubmit email that address an "Activate Form" link. Click it once, and every later enquiry arrives automatically.

If sending fails, the form opens the visitor's email app with the enquiry written out. It also does this wherever outside requests are blocked, such as a claude.ai preview.
