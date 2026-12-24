# Development guide

English · [简体中文](DEVELOPMENT_zh.md)

## Local development

The site uses Astro to generate static pages. With Node.js 22.12 or later installed, run these commands from the project directory.

```sh
npm ci
npm run dev
```

## Build and deployment

To build the site and preview the production output locally, run both commands below.

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/`. The suggestion link points to the site’s Tally form by default. To use a different form, set `PUBLIC_STORY_FORM_URL` and rebuild. [Example configuration](.env.example)

## Story files

Add one JSON file per story in [`src/data/stories/`](src/data/stories/), named `<id>.json`. Give the entry a stable `id` and record its `title`, `maker`, original publication `date` (`YYYY-MM-DD`), `category`, a short editorial `summary` in English, and the original URL (`source`). Set `status` to `published` after editorial approval. See the [story schema](src/lib/stories.ts) for category values and field validation.

When publishing a story, set `addedAt` to the time it joins the collection in UTC, including seconds (for example, `2026-12-24T10:45:01Z`). Drafts can omit it. Keep this timestamp unchanged when editing the story. The collection and category lists show the most recently added stories first. Stories added together appear in descending order of original publication date, then by ID. The date shown to readers is the original publication date.

For submission, review, and publication, see the [contribution guide](CONTRIBUTING.md).
