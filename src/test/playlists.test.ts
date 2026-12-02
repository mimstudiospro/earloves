import { describe, expect, it } from "vitest";
import { PLAYLIST_TAGS, playlists, playlistsByTag, spotifyEmbed } from "../lib/playlists";

describe("playlists data (ported verbatim from the main site)", () => {
  it("has all 8 playlists with real Spotify links", () => {
    expect(playlists).toHaveLength(8);
    for (const p of playlists) {
      expect(p.href).toMatch(/^https:\/\/open\.spotify\.com\/playlist\/[A-Za-z0-9]+$/);
      expect(p.platform).toBe("Spotify");
    }
  });

  it("includes the Earloves playlist itself", () => {
    const earloves = playlists.find((p) => p.slug === "earloves");
    expect(earloves?.title).toBe("Earloves");
    expect(earloves?.href).toBe("https://open.spotify.com/playlist/4hsQTEj4ZLSlYmgUa9htXJ");
  });

  it("filters by tag", () => {
    expect(playlistsByTag("All")).toHaveLength(8);
    expect(playlistsByTag("Wedding").map((p) => p.slug)).toEqual(["earloves"]);
    expect(playlistsByTag("Banda / Regional").map((p) => p.slug)).toEqual(["banda"]);
    expect(playlistsByTag("Late Night Lounge").map((p) => p.slug)).toEqual(["bachata"]);
    expect(playlistsByTag("Cocktail / Dinner").map((p) => p.slug)).toEqual(["earloves"]);
  });

  it("offers the four filter tags", () => {
    expect([...PLAYLIST_TAGS]).toEqual([
      "Wedding",
      "Cocktail / Dinner",
      "Banda / Regional",
      "Late Night Lounge",
    ]);
  });

  it("builds a Spotify embed URL from a share link", () => {
    expect(spotifyEmbed("https://open.spotify.com/playlist/4hsQTEj4ZLSlYmgUa9htXJ")).toBe(
      "https://open.spotify.com/embed/playlist/4hsQTEj4ZLSlYmgUa9htXJ?utm_source=generator&theme=0",
    );
    expect(spotifyEmbed("https://example.com/playlist/abc")).toBeNull();
  });

  it("every playlist has the fields the grid renders", () => {
    for (const p of playlists) {
      expect(p.title.length).toBeGreaterThan(0);
      expect(p.occasion.length).toBeGreaterThan(0);
      expect(p.mood.length).toBeGreaterThan(0);
      expect(p.description.length).toBeGreaterThan(0);
      expect(Array.isArray(p.tags)).toBe(true);
    }
  });
});
