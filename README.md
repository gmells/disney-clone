# Streamhouse (disney-clone)

A streaming-site clone built with Next.js (App Router), as a learning project. It has:

- a home page with a featured title and rows by genre, "Recommended for you" (unwatched) and "Watch again" (watched);
- a page for each title, with a Play button that plays the video and marks it as watched (`POST /api/seen`);
- an optional [Hygraph](https://hygraph.com) back end. Without it the app shows built-in sample titles, so it runs with no account or keys.

All sample titles are made up, and thumbnails are drawn with CSS gradients; no third-party artwork is included.

## Run it

Needs Node.js 20.9 or newer.

```bash
git clone https://github.com/gmells/disney-clone.git
cd disney-clone
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint
```

## Use your own Hygraph project (optional)

1. Copy `.env.example` to `.env.local` (git ignores it) and fill in `HYGRAPH_ENDPOINT` and `HYGRAPH_TOKEN`. Never commit the token.
2. The Hygraph schema the app expects:
   - **Video:** `title` (text), `slug` (text, unique), `description` (text), `tags` (text, list; e.g. family, adventure, animation, thriller, classic), `seen` (boolean), `thumbnail` (asset), `mp4` (asset).
   - **Account** (optional): `username` (text, unique), `avatar` (asset). Set `HYGRAPH_ACCOUNT_USERNAME` to show it in the top bar.
3. The token needs read access, plus update and publish on Video if you want "watched" to be saved.
