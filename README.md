# Sean Pheneger: Notes and Resources

This repository holds the source for seanpheneger.com. The site has my developer notes, learning resources, early projects, and the story of how I started in software. It uses [Astro](https://astro.build), and Netlify hosts it.

For my current work and experience, see my portfolio at https://seanpheneger.dev.

## Requirements

- Node.js 22.23.4 or later (`.nvmrc` sets Node 24)
- pnpm 9 (the `packageManager` field in `package.json` sets the version)

## Commands

| Command        | Result                                                  |
| -------------- | ------------------------------------------------------- |
| `pnpm install` | Installs the dependencies.                              |
| `pnpm dev`     | Starts the development server at http://localhost:4321. |
| `pnpm build`   | Type-checks the site and writes it to `dist/`.          |
| `pnpm preview` | Serves the `dist/` build locally.                       |
| `pnpm check`   | Type-checks `.astro` and `.ts` files.                   |
| `pnpm format`  | Formats the code with Prettier.                         |

## Project structure

| Path                  | Contents                                             |
| --------------------- | ---------------------------------------------------- |
| `src/content/notes/`  | One Markdown file for each note.                     |
| `src/content.config.ts` | The schema for the notes collection.               |
| `src/data/`           | Site links, project cards, and the resource list.    |
| `src/pages/`          | One file for each route.                             |
| `src/layouts/`        | The shared page layout.                              |
| `src/styles/global.css` | All styles. The colors match the portfolio site.   |

## Add a note

1. Create a Markdown file in `src/content/notes/`.
2. Add front matter with a `title` and a `date` in `YYYY-MM-DD` format.
3. Run `pnpm dev` to see the note at `/notes/<file-name>/`.

The file name becomes the URL. Do not rename existing files, or their old links will break.

## Deploy

Netlify reads `netlify.toml`. It runs `pnpm build` and publishes the `dist/` folder. The file also redirects the old `/blog` URLs to `/notes/`, because the Contentful blog no longer exists.
