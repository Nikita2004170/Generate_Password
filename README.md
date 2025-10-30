# Generate Password (React + Vite)

A small React + Vite demo that generates passwords with adjustable length, optional numbers and special characters, and a copy-to-clipboard button. Uses Tailwind CSS for basic styling.

## Features

- Adjustable password length (slider)
- Include numbers and/or special characters (checkboxes)
- Auto-generated on change
- Copy password to clipboard

## Setup

1. Install dependencies: npm install
2. Run a dev server: npm run dev
3. Build for production: npm run build
4. Preview a production build: npm run preview

Available npm scripts (from package.json):

- dev — start Vite dev server
- build — build production bundle
- preview — preview production build
- lint — run ESLint

## Usage

Open the app at the dev server URL (usually http://localhost:5173). Use the slider to set password length, toggle the checkboxes to include numbers or special characters, and click "copy" to copy the generated password.

## Notes

- This project uses Vite, React 19, and Tailwind CSS.
- The generator uses a simple random selection approach — do not use for high-security needs.

## License

MIT
