import { useState } from "react";
import { PLAYLIST_TAGS, playlists, playlistsByTag, spotifyEmbed } from "./lib/playlists";
import { PlaylistRequestForm } from "./components/PlaylistRequestForm";

function SpotifyMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 text-[#1DB954]" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <g fill="none" stroke="var(--card)" strokeWidth="1.7" strokeLinecap="round">
        <path d="M7 9.2c3.2-1.1 6.6-.7 9.6 1.1" />
        <path d="M7.4 12.6c2.8-.9 5.8-.5 8.4 1" />
        <path d="M7.9 15.9c2.3-.7 4.8-.4 7 .8" />
      </g>
    </svg>
  );
}

export default function App() {
  const [tag, setTag] = useState("All");
  const shown = playlistsByTag(tag);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-background">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <img
              src="./earloves-mark.webp"
              alt="earloves logo — an ear formed by sound waves with a heart in the center"
              className="size-8 rounded-lg"
            />
            <span className="font-display text-xl font-semibold tracking-tight">earloves</span>
          </a>
          <nav className="flex items-center gap-5 text-sm">
            <a href="#playlists" className="hover:text-accent">
              Playlists
            </a>
            <a href="#request" className="hover:text-accent">
              Request
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero — the main site's /playlists hero structure, with
            Hiram's tagline as the headline. */}
        <section className="border-b border-foreground px-5 pt-14 pb-10 md:px-8 md:pt-20 md:pb-14">
          <p className="label text-accent">earloves</p>
          <h1 className="headline mt-6 max-w-[16ch] text-[12vw] text-foreground md:text-[7vw]">
            What your ears love to hear.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-snug text-foreground/80">
            Curated playlists for weddings, dinners, conferences and everything in between — in
            English, Spanish, or both. Press play, or ask for one made for your event.
          </p>
          <a
            href="#request"
            className="mt-10 inline-block rounded-full bg-foreground px-7 py-3 text-sm text-background hover:opacity-90"
          >
            Request a playlist
          </a>
        </section>

        {/* Playlists — the main site's /playlists grid, verbatim. */}
        <section id="playlists" className="scroll-mt-20 px-5 py-16 md:px-8 md:py-24">
          <p className="headline text-3xl text-foreground md:text-4xl">
            The right song for every room.
          </p>
          <div className="mt-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-foreground pb-6">
            <h2 className="headline text-4xl text-foreground md:text-5xl">Curated playlists</h2>
            <p className="label text-muted-foreground">{shown.length} playlists</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by occasion">
            {["All", ...PLAYLIST_TAGS].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTag(t)}
                aria-pressed={tag === t}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  tag === t
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-foreground hover:bg-muted"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <ul className="mt-px grid gap-px border-x border-b border-foreground bg-foreground md:grid-cols-2 lg:grid-cols-4">
            {shown.map((p) => {
              const embed = p.href ? spotifyEmbed(p.href) : null;
              return (
                <li key={p.slug} className="flex flex-col bg-background p-7">
                  <p className="label text-accent">
                    No. {String(playlists.indexOf(p) + 1).padStart(2, "0")} · {p.occasion}
                  </p>
                  <h3 className="headline mt-6 text-3xl text-foreground">{p.title}</h3>
                  <p className="mt-2 label text-muted-foreground">{p.mood}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">
                    {p.description}
                  </p>
                  {embed && (
                    <iframe
                      title={`${p.title} — Spotify`}
                      src={embed}
                      height={152}
                      loading="lazy"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      className="mt-6 w-full border-0"
                    />
                  )}
                  {p.href ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 text-sm font-semibold text-accent underline underline-offset-4"
                    >
                      Listen on {p.platform} →
                    </a>
                  ) : (
                    <p className="mt-8 text-sm font-semibold text-muted-foreground">
                      Link coming soon
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <SpotifyMark />
            All playlists are Spotify-only.
          </p>
        </section>

        {/* Request form — the main site's /playlists request section, verbatim. */}
        <section id="request" className="scroll-mt-20 border-t border-foreground bg-muted">
          <div className="mx-auto max-w-4xl px-6 py-24">
            <p className="label text-accent">Custom playlist</p>
            <h2 className="headline mt-6 text-4xl text-foreground md:text-5xl text-balance">
              Planning an event? Request a playlist.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Tell the studio about the occasion, the people and the feeling you want in the
              room. You&apos;ll get a playlist built around your moments.
            </p>
            <div className="mt-12">
              <PlaylistRequestForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-foreground px-5 py-10 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src="./earloves-mark.webp"
              alt=""
              aria-hidden="true"
              className="size-7 rounded-md"
            />
            <p className="text-sm text-foreground">
              <span className="font-semibold">earloves</span>
              <span className="text-muted-foreground"> — What your ears love to hear.</span>
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            A mimstudiospro studio ·{" "}
            <a
              href="https://mimstudiospro.com"
              className="text-accent underline underline-offset-4"
            >
              mimstudiospro.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
