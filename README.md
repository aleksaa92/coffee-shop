# Brew & Co. — Astro + Keystatic site template

A clean, modern, mobile-responsive one-page marketing site with a built-in CMS,
built so you can spin up a new local-business site quickly and hand the client a
friendly editing UI at `/keystatic`.

The demo content is a fictional coffee shop, **Brew & Co.**

- **Astro** (static output + on-demand CMS routes)
- **Keystatic** CMS — edit every word from the browser at `/keystatic`
- **Tailwind CSS v4**
- **TypeScript**

---

## Quick start

```bash
npm install
npm run dev
```

Then open:

- **http://localhost:4321** — the website
- **http://localhost:4321/keystatic** — the CMS editing UI

That's it. The site renders complete, professional content out of the box with
zero configuration — the defaults live in [`/client-config`](#the-client-config-pattern).

---

## How it's organised

```
client-config/          ← per-client defaults (edit these to rebrand)
  brand.ts                site name, logo, primary color, fonts
  content.ts              all default text for every section
keystatic.config.tsx    ← CMS schema: what the client can edit
src/
  components/             section components (Hero, About, Services, …)
  layouts/BaseLayout.astro
  lib/
    reader.ts             Keystatic reader (reads CMS files at build)
    content.ts            merges CMS values over client-config defaults
    color.ts              derives the button hover shade from the primary color
  pages/
    index.astro           the one-pager
    blog/index.astro      post listing
    blog/[slug].astro     individual post
  content/                ← content written by the CMS (settings, posts, …)
public/images/           logo + placeholder images
netlify.toml             deploy config
```

### How content resolves

Every section reads its text through `src/lib/content.ts`, which:

1. reads the matching Keystatic file (e.g. the `hero` singleton), then
2. falls back to the default in `client-config/content.ts` for any value the
   client hasn't saved yet.

So the site always looks finished, and anything the client edits in `/keystatic`
immediately overrides the default.

---

## Editing content (the client's view)

Go to **`/keystatic`**. Everything is editable, grouped in the sidebar:

| Section | What can be edited |
| --- | --- |
| **Site settings** | site name, logo, **primary color** (re-themes the whole site), tagline |
| **Hero** | headline, subheadline, button label + link |
| **About** | heading, body text, image, image alt |
| **Services / Menu** | the 3 cards — icon, title, description (add/remove/reorder) |
| **Testimonials** | quotes, names, roles (add/remove/reorder) |
| **Contact** | address, phone, email, hours, Google Maps embed |
| **Blog posts** | title, date, cover image, excerpt, rich-text body |

Saving writes plain files into `src/content/`. In local mode (the default) those
are written straight to disk — commit them to Git to deploy the changes.

### Setting the Google Map

In Google Maps: find the location → **Share** → **Embed a map** → copy the
`src="..."` value out of the `<iframe>` and paste it into
**Contact → Google Maps embed URL**.

---

## Rebranding for a new client

You have two options — use either or both:

1. **Edit the config files** — change [`client-config/brand.ts`](client-config/brand.ts)
   (name, logo, primary color, fonts) and
   [`client-config/content.ts`](client-config/content.ts) (all the copy).
   Drop the new logo/images into `public/images/`.
2. **Use the CMS** — hand the client `/keystatic` and let them fill it in.

The primary color is the big one: set it once (hex) and every button, link,
icon and accent across the site updates automatically.

---

## Deploying to Netlify

The project is preconfigured with the `@astrojs/netlify` adapter and a
[`netlify.toml`](netlify.toml).

1. Push the repo to GitHub/GitLab.
2. In Netlify: **Add new site → Import an existing project**, pick the repo.
3. Netlify auto-detects the settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 22
4. Deploy. The marketing pages are served as static files; the `/keystatic`
   admin and its API run as serverless functions.

---

## Giving the client access to `/keystatic`

Out of the box, Keystatic runs in **local mode** — great for development, since
edits write directly to your working copy. For a live site you want **GitHub
mode**, so the client can log in and their edits become commits/PRs.

1. Create a [Keystatic GitHub App](https://keystatic.com/docs/github-mode)
   (Keystatic's docs walk you through it) and connect it to the site's repo.
2. In [`keystatic.config.tsx`](keystatic.config.tsx), switch the storage block:

   ```ts
   storage: {
     kind: 'github',
     repo: 'your-org/your-repo',
   },
   ```

3. Add the App's credentials as environment variables in Netlify
   (`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
   `KEYSTATIC_SECRET` — see the Keystatic docs).
4. Invite the client as a collaborator on the repo. They visit
   `https://your-site/keystatic`, sign in with GitHub, and edit. Saving opens a
   commit/PR that triggers a Netlify rebuild.

For non-technical clients you can enable Keystatic Cloud or branch-based editing
so they never touch Git directly — see the Keystatic docs linked above.

---

## Scripts

| Command | Does |
| --- | --- |
| `npm run dev` | Start the dev server (site + CMS) |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Notes & gotchas

- **Placeholder images** in `public/images/` are simple SVGs so the repo stays
  light. Replace them (or upload via the CMS) with real photography.
- **Markdoc** powers the blog body; it's rendered to HTML at build time, so the
  deployed blog pages are fully static.
- The **map embed** default points at a generic location — set the real one in
  the CMS before going live.
