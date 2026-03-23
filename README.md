# Soso Is a Cat

A playful, production-style Next.js App Router website for Soso.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Project Structure

```text
src/
	app/                  # Routes, layouts, metadata, global styles
	components/
		home/               # Homepage sections
		gallery/            # Gallery feature components
		layout/             # Site shell, header, footer
		ui/                 # Shared presentational primitives
	data/                 # Static page content and gallery data
	lib/
		constants/          # Site config and nav constants
		metadata.ts         # Reusable metadata helper
		types/              # Shared TypeScript domain types
public/                 # Static assets/images
```

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Notes

- If localhost shows an internal error while `next dev` was previously running, stop old processes on port `3000` and restart.
- Gallery and homepage content are data-driven via files in `src/data`.
