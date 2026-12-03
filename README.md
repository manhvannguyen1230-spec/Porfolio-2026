# Ray Portfolio

Static bilingual UX and product design portfolio with six detailed case studies.

## Local preview

Requires Node.js. Run `node server.cjs` from this directory, then open the URL printed in the terminal. On Windows, you can also run `Preview.cmd`.

## Editing

- `index.html`: main page.
- `styles.css`: layout and visual styles.
- `i18n.js`: Vietnamese / English interface and language preference.
- `projects.json`: project data loaded by the website, including both language versions.
- `case-studies/`: editable Vietnamese and English case study HTML. Keep the corresponding `content` / `contentEn` fields in `projects.json` in sync when editing.
- `motion.js` and `services-motion.js`: hero, project reel and expertise animations.
- `assets/`: local images and logos.

Deploy the directory as static files. The local preview server is not required for static hosting.
