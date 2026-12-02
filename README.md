# earloves

What your ears love to hear.

Hiram's music home — the curated Spotify playlists for events that used to live on
mimstudiospro.com, now on their own subdomain. The look is ported from the main
site's playlists pages (same layout, tokens, and components).

- Home: the playlists — 8 curated Spotify playlists with embeds and occasion filters.
- Request: a form to request a custom playlist for an event (writes to the shared
  main-site Supabase `playlist_requests` table).

Stack: Vite 8 + React 19 + TypeScript + Tailwind v4, anchor navigation,
relative base `./`. Deployed to GitHub Pages; the custom domain
earloves.mimstudiospro.com is registered after DNS is set (see the Pages API
`cname` — the CNAME file alone does not register it for workflow builds).
