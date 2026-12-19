# hirolastudio_landingpage

One editable real estate landing page contains the realtor, architecture, and villa sections. The site opens directly into the landing page.

## Run locally

Run `npm start` and open http://localhost:8000. Serving the existing pages requires only Node.js.

## Files

- `index.html`: all landing page sections and navigation.
- `css/styles.css`: shared foundation and scoped section styles.
- `js/main.js`: shared animation initialization and player integration.
- `js/animations.js`: animation definitions for all sections.
- `js/jquery.js`, `js/runtime.js`, `js/lottie.js`: shared vendor libraries.
- `assets/images/`, `assets/fonts/`, `assets/videos/`, `assets/animations/`: all local media in one place.
- `scripts/`: local server and validation checks.

## Update styles

Edit `index.html`, `css/styles.css`, and the animation files directly. Run `npm install` to install development tools, then `npm run format` to format the source. `npm run build` validates local asset references, section links, unique IDs, and JavaScript syntax; the site does not require a bundling step.

Section classes use `arch-`, `villa-`, and `estate-` prefixes. Shared component hooks use `ui-`. Styles are scoped to their section groups to preserve typography and layout. One interaction store initializes all animations. Keep runtime element IDs intact when editing animated sections.

Images and section copy are kept locally. Navigation links point to sections on this page. The old preview gallery and separate page folders are no longer part of the active site. Source backups are stored in the ignored `.checks/unified/legacy/` folder. Bundled vendor scripts retain their existing notices.

Run `npm test` while the local server is running to check desktop, tablet, and mobile rendering in the installed Chrome browser, including the menu, scroll animations, horizontal gallery, testimonial slider, images, and runtime errors. Screenshots are stored in the ignored `.checks/landing/` folder.
