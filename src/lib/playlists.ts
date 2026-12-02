// Curated playlists for events. Paste each playlist's share link into `href`.
// A playlist with an empty `href` shows as "Link coming soon".

export type Playlist = {
  slug: string;
  title: string;
  occasion: string;
  mood: string;
  description: string;
  href: string;
  platform: string;
  /** Occasion tags for the filter row. Only set where the playlist's
   * own occasion/mood supports it — Salsa, Cumbia, Line Dances, Gym
   * and Originals carry no tag from this set and show under "All". */
  tags: string[];
};

export const playlists: Playlist[] = [
  {
    slug: "banda",
    title: "Banda",
    occasion: "Dance floor · Regional Mexican",
    mood: "Brass · tambora · fiesta",
    description: "Big brass and a driving tambora — the sound that fills a Mexican celebration.",
    href: "https://open.spotify.com/playlist/7snkHPNi3hygmbdKS5wB7j",
    platform: "Spotify",
    tags: ["Banda / Regional"],
  },
  {
    slug: "earloves",
    title: "Earloves",
    occasion: "Studio favorites · all occasions",
    mood: "Eclectic · 300+ songs · press shuffle",
    description: "The studio's long-running list of songs worth hearing again — hours of music for any gathering.",
    href: "https://open.spotify.com/playlist/4hsQTEj4ZLSlYmgUa9htXJ",
    platform: "Spotify",
    tags: ["Wedding", "Cocktail / Dinner"],
  },
  {
    slug: "originals",
    title: "Originals",
    occasion: "Original music by MIM",
    mood: "Studio-made · mimstudiospro",
    description: "Songs written and produced at mimstudiospro — the studio's own sound.",
    href: "https://open.spotify.com/playlist/4ZEYONtbmjxlrns297sner",
    platform: "Spotify",
    tags: [],
  },
  {
    slug: "gym",
    title: "Gym",
    occasion: "Workouts & training",
    mood: "High energy · heavy beats · 70+ songs",
    description: "Fast, loud and relentless — for lifting, running and the last rep.",
    href: "https://open.spotify.com/playlist/12EUKiyWD7UrukQAa6dacQ",
    platform: "Spotify",
    tags: [],
  },
  {
    slug: "bachata",
    title: "Bachata",
    occasion: "Dance floor · Dominican",
    mood: "Romantic · guitar · sway",
    description: "Twenty bachatas for close dancing — sweet guitar, steady hips, late nights.",
    href: "https://open.spotify.com/playlist/0p5XKwsl8Kf0cW7I84wgQq",
    platform: "Spotify",
    tags: ["Late Night Lounge"],
  },
  {
    slug: "salsa",
    title: "Salsa",
    occasion: "Dance floor · Caribbean",
    mood: "Brass · clave · fast feet",
    description: "Twenty-one salsas with horns up front — made for turns, spins and a full floor.",
    href: "https://open.spotify.com/playlist/3ku87vlEM4JIweVN06gRml",
    platform: "Spotify",
    tags: [],
  },
  {
    slug: "cumbia",
    title: "Cumbia",
    occasion: "Dance floor · Colombian & Mexican",
    mood: "Accordion · güiro · steady sway",
    description: "Cumbias that keep every generation on the floor — easy steps, rolling rhythm, all night.",
    href: "https://open.spotify.com/playlist/4wzydmXfQ0Vn2E0Xpvkm0d",
    platform: "Spotify",
    tags: [],
  },
  {
    slug: "line-dances",
    title: "Line Dances",
    occasion: "Dance floor · everyone together",
    mood: "Group steps · crowd favorites",
    description: "The songs that pull the whole room into one line — no partner needed, just follow the step.",
    href: "https://open.spotify.com/playlist/0P8DkgKj6tKQfzlo3FVMNF",
    platform: "Spotify",
    tags: [],
  },
];

/** Occasion tags offered by the filter row on /playlists. */
export const PLAYLIST_TAGS = ["Wedding", "Cocktail / Dinner", "Banda / Regional", "Late Night Lounge"] as const;

/** Playlists carrying a tag ("All" returns every playlist). */
export function playlistsByTag(tag: string) {
  if (tag === "All") return playlists;
  return playlists.filter((p) => p.tags.includes(tag));
}

/** Spotify share link -> embeddable player URL, or null for other platforms. */
export function spotifyEmbed(href: string): string | null {
  const m = /^https:\/\/open\.spotify\.com\/(playlist|album)\/([A-Za-z0-9]+)/.exec(href);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0` : null;
}

export const EVENT_TYPES = [
  "Wedding",
  "Reception or mixer",
  "Dinner party",
  "Corporate event or conference",
  "Dance or party",
  "Family gathering",
  "Focus or study",
  "Workout or fitness class",
  "Other",
];
