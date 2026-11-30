# AI Decision Graph

English · [简体中文](README_zh.md)

[Read the stories](https://aidecisiongraph.com/) · [How we choose them](https://aidecisiongraph.com/about/) · [Suggest a story](https://tally.so/r/Arv8Qe)

*What can humans do with AI?* This collection follows people who used AI to do something they previously found difficult. Each story starts with a problem and traces the decisions the person made, where AI helped, and what happened. An experiment that failed belongs here too, if the original account shows what went wrong.

Each entry has a short editorial summary in English. Click the title to read the original account in a new tab, or use the copy button to share the same link. Stories appear newest first by original publication date. When the collection spans multiple categories, readers can filter by areas such as everyday life, creative work, learning, or work. The count reflects the stories in view.

## Suggesting and publishing stories

1. **Suggest a story.** Send the original article URL and your email through Tally, or open a pull request (PR) in this repository with the original URL. A short note about what caught your eye is welcome either way. [Tally form](https://tally.so/r/Arv8Qe)
2. **Editorial review.** The editor receives form suggestions by email and reviews PR suggestions in the PR. Both follow the same criteria. The original account should show who tried what, why they used AI, which decisions they made, and what happened. The editor also checks the author and publication date. A failed experiment can qualify.
3. **Approval and merge.** For an accepted form suggestion, the editor adds the entry in a new PR. For an accepted PR suggestion, the editor works in the existing PR. In both cases, the editor merges the reviewed entry into the main branch.
4. **Publication.** Merging into the main branch triggers the site's automatic deployment. The story appears on the site when deployment finishes.

If the editor passes on a story, they try to explain why by email for form submissions or in a comment on the PR. Replies depend on the editor's availability.

Title a story PR `Add story: <article title>`, for example `Add story: Finding the source of a mysterious beep`. You can use any branch name. The **Story submission check** checks the title, JSON syntax, required fields, and story IDs. It runs again when you edit the PR title or push a correction.

Add one JSON file per story in [`src/data/stories/`](src/data/stories/), named `<id>.json`. Give each entry a stable `id` and record its `title`, `maker`, `date` (`YYYY-MM-DD`), `category`, `summary`, and original URL (`source`). Set `status` to `published` after approval. Keep submission contact details in Tally for editorial follow-up. [Categories and field validation](src/lib/stories.ts)

## Local development

The site uses Astro to generate static pages. With Node.js 22.12 or later installed, run these commands from the project directory.

```sh
npm ci
npm run dev
```

To build the site and preview the production output locally, run both commands below.

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/`. The suggestion link points to the site's Tally form by default. To use a different form, set `PUBLIC_STORY_FORM_URL` and rebuild. [Example configuration](.env.example)
