# Petra M. Brautatelier — Website-Konzept

An independent redesign concept prepared by Ebram for Petra M. Brautatelier in Ravensburg. This repository contains a demonstration only; it is not the atelier's official website.

## Project goals

- Present the atelier's existing labels and visual identity in a calm, editorial layout.
- Make the collection, fitting enquiry and contact paths easy to discover.
- Provide a responsive, keyboard-accessible experience in German.
- Keep all business claims limited to information verified from the atelier's public website.

## Tech stack

- React 18
- TypeScript
- Vite
- Lucide React
- Responsive CSS

## Local development

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Demo and image notes

- The page is clearly labelled as an independent concept and includes `noindex, nofollow` metadata.
- Images are referenced remotely from the atelier's publicly accessible website pages; they are not stored in this repository.
- Image availability and permission for any public/commercial launch must be confirmed with the atelier.
- Do not present, merge or deploy this concept as the official business website without the owner's approval.

## Project documentation

- `research/website-protocol.md` — scope and implementation protocol.
- `research/assets-inventory.md` — image sources and usage notes.

## Validation status

Automated CI and manual browser checks must pass before this concept is considered ready to share. Test narrow mobile widths (390px and 500px), tablet and desktop layouts, keyboard navigation, and remote image loading.
