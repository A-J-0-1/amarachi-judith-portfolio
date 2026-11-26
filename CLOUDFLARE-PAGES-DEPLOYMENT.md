# Amarachi Judith Portfolio — Cloudflare Pages

This is the static-hosting version of the exported Manus portfolio. The original page design, content sections, styling, responsive layout, case-study selector and motion/hover effects are retained. The visitor chat, private inbox, Manus OAuth, analytics injection, and Express/tRPC runtime have been removed. Contact actions now open the visitor's email app using `mailto:`.

## Required before publishing

The exported ZIP did **not** include any of the seven image files used by the design. Add the original images to `client/public/images/` using the exact filenames listed in `client/public/images/ASSETS-NEEDED.txt`. The previous `/manus-storage/...` URLs only worked inside the Manus environment and are not portable.

Also check the email address and social profile links in `client/src/pages/Home.tsx` before publishing.

## Build locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run build`.
4. Vite creates the deployable static site in the root `dist/` folder.

## Cloudflare Pages settings

- Framework preset: **Vite** (or **None**)
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Environment variables: none required

Connect the project to a Git repository in Cloudflare Pages. Alternatively, use the Pages Direct Upload flow with the contents of the generated `dist/` folder. Do not upload the raw source ZIP as the deployable output.

## What no longer needs configuring

No database, email server, private inbox, API server, Manus login, or secret environment variables are required. The `mailto:` links rely on the visitor having an email app or webmail handler configured. Cloudflare will provide a `*.pages.dev` address; a custom domain is optional.


## Portfolio photos

The latest package includes the seven photos supplied in chat. They are stored in
`client/public/images/` and are referenced by the portfolio page. The FreelanceDAO
and Graceplus case-study cards use the neutral profile portrait until project-specific
photos for those engagements are supplied; this avoids presenting an unrelated event
photo as evidence for those projects.
