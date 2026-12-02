import { useState, type FormEvent } from "react";
import { z } from "zod";
import { supabase } from "../lib/supabase";
import { EVENT_TYPES } from "../lib/playlists";

const opt = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

const schema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(120),
  email: z.string().trim().email("Add a valid email address").max(255),
  event_type: z.string().trim().min(1, "Choose the kind of event").max(120),
  event_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a valid date")
    .optional()
    .or(z.literal("")),
  duration: opt(60),
  language: opt(60),
  platform: opt(60),
  vibe: opt(500),
  notes: opt(2000),
});

const DURATIONS = ["Under 1 hour", "1–2 hours", "2–4 hours", "4+ hours"];
const LANGUAGES = ["English", "Spanish", "English & Spanish", "Instrumental only"];
const PLATFORMS = ["Spotify", "Apple Music", "YouTube Music", "Any"];

const inputClass =
  "w-full border border-foreground bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent";
const labelClass = "block text-[11px] uppercase tracking-[0.24em] text-muted-foreground";

function Select({
  id,
  name,
  label,
  options,
  required,
}: {
  id: string;
  name: string;
  label: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
        {required ? " *" : ""}
      </label>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        className={`mt-2 ${inputClass}`}
      >
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export function PlaylistRequestForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const form = event.currentTarget;
    const parsed = schema.safeParse(Object.fromEntries(new FormData(form).entries()));
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    if (!supabase) {
      setError("The request form is not set up yet. Please try again later.");
      return;
    }
    setStatus("sending");
    const v = parsed.data;
    const submissionId = crypto.randomUUID();
    const { error: insertError } = await supabase.from("playlist_requests").insert({
      id: submissionId,
      name: v.name,
      email: v.email,
      event_type: v.event_type,
      event_date: v.event_date || null,
      duration: v.duration || null,
      language: v.language || null,
      platform: v.platform || null,
      vibe: v.vibe || null,
      notes: v.notes || null,
    });
    if (insertError) {
      setStatus("idle");
      setError("Something went wrong sending your request. Please try again.");
      return;
    }
    form.reset();
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="border border-foreground bg-background p-10 text-center">
        <p className="headline text-3xl text-foreground">Request received.</p>
        <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">
          Thank you — the studio will be in touch about your playlist.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 border border-foreground px-6 py-3 text-sm text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          Request another playlist
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border border-foreground bg-background p-6 text-left md:p-10"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="pl-name">
            Name *
          </label>
          <input
            id="pl-name"
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            className={`mt-2 ${inputClass}`}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="pl-email">
            Email *
          </label>
          <input
            id="pl-email"
            name="email"
            type="email"
            required
            maxLength={255}
            autoComplete="email"
            className={`mt-2 ${inputClass}`}
            placeholder="you@example.com"
          />
        </div>
        <Select
          id="pl-event"
          name="event_type"
          label="Event"
          options={EVENT_TYPES}
          required
        />
        <div>
          <label className={labelClass} htmlFor="pl-date">
            Event date
          </label>
          <input id="pl-date" name="event_date" type="date" className={`mt-2 ${inputClass}`} />
        </div>
        <Select id="pl-duration" name="duration" label="Length" options={DURATIONS} />
        <Select id="pl-language" name="language" label="Language" options={LANGUAGES} />
        <Select id="pl-platform" name="platform" label="Platform" options={PLATFORMS} />
        <div>
          <label className={labelClass} htmlFor="pl-vibe">
            Vibe or genres
          </label>
          <input
            id="pl-vibe"
            name="vibe"
            maxLength={500}
            className={`mt-2 ${inputClass}`}
            placeholder="e.g. soft jazz, then salsa"
          />
        </div>
        <div className="md:col-span-2">
          <label className={labelClass} htmlFor="pl-notes">
            Anything else
          </label>
          <textarea
            id="pl-notes"
            name="notes"
            rows={4}
            maxLength={2000}
            className={`mt-2 ${inputClass}`}
            placeholder="Must-play songs, songs to avoid, key moments (entrance, first dance, toast)…"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-6 text-sm text-accent">
          {error}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-foreground px-7 py-3 text-sm text-background transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Request a playlist"}
        </button>
        <p className="text-xs text-muted-foreground">Typical reply within two business days.</p>
      </div>
    </form>
  );
}
