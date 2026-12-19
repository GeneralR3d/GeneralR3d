# Repository Guidelines

## Project Structure

- `app/` contains the Next.js App Router pages and layouts for the portfolio and blog. Global styles and Tailwind v4 theme tokens live in `app/globals.css`.
- `components/` holds shared React components, with UI primitives in `components/ui/`. Hooks live in `hooks/` and `components/hooks/`. Edit portfolio content in `lib/data.ts`.
- Add blog posts to `content/posts/` with `title`, `date` (`YYYY-MM-DD`), and `description` frontmatter. `lib/blog.ts` reads the posts and derives each URL slug from its filename. Put site images in `public/images/` and blog images in `public/img/`.

## Build and Development

- `npm ci` installs the locked dependencies. Use Node.js 20 to match GitHub Actions.
- `npm run dev` starts the local site at `http://localhost:3000`.
- `npx tsc --noEmit` checks TypeScript without building the site.
- `npm run build` checks types and generates the static site in `out/`. GitHub Actions deploys this directory to GitHub Pages. Keep new routes compatible with static export and enumerate dynamic routes with `generateStaticParams` where needed.

## Coding Style and Naming

Use strict TypeScript, two-space indentation, and `@/` imports for shared modules. Follow existing filename patterns such as `ExperienceCard.tsx` for site components and `text-rotate.tsx` for UI primitives. Use shared CSS tokens in Tailwind utilities such as `text-(--fg)`. The repo has no formatter configured, and `npm run lint` prompts for ESLint setup.

## Testing

Run `npm run build` before opening a PR. Check affected pages in a browser at narrow and wide widths. For blog changes, verify the listing, post URL, and images. The `scratch/test_date*.js` files are manual date checks. There is no configured test runner or coverage threshold.

## Commits and Pull Requests

Use short, action-oriented commit subjects such as `Add NTU and Grab logos to Experience`. In the PR, summarize the change, list the checks you ran, link related issues when applicable, and include screenshots for visible changes.
