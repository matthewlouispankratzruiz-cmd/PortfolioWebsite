# Pink Robotics

A React portfolio with Tailwind CSS utilities in JSX className attributes. React generates static HTML for the home page and each project, so detail links work on refresh without a rewrite or client-side JavaScript.

## Run locally

Use Node.js 22+ and pnpm. Run `pnpm install`, then `pnpm dev`. Open http://127.0.0.1:4173. Rebuild after editing. Run `pnpm build` and `pnpm test` to verify the output.

## Edit the portfolio

Replace the sample entries in `src/projects.js`, place illustrations in `public/images/`, and edit the introduction in `src/build.jsx`. Each entry generates a home card and a page at `/projects/<slug>/`. Deploy the generated `dist/` directory at the root of a static website with directory index support.

## Format the code

Run `pnpm format` to format the source, or `pnpm run format:check` to check it without changing files.
