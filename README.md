# hirolastudio_landingpage

A single landing page containing the realtor, architecture, and villa sections.

Run `node server.cjs` and open http://localhost:8000. No npm installation or build step is needed. The same static files can also be uploaded to a static web host.

- `index.html`: all sections and navigation.
- `css/styles.css`: page styles.
- `js/main.js` and `js/animations.js`: animation setup and definitions.
- Other files in `js/`: the local libraries needed by the page.
- `assets/`: images, fonts, videos, and animation data used by the page.
- `server.cjs`: local preview server using only Node.js built-in modules.

Edit the HTML, CSS, and animation files directly. Keep runtime element IDs intact when editing animated sections. Third-party library notices remain inside the bundled scripts.
