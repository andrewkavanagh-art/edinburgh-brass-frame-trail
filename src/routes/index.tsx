import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { redTrail, type Stop } from "@/data/red-trail";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Plaque Hunt — Edinburgh Red Trail" },
      { name: "description", content: "Ten brass plaques, ten classic views of Edinburgh's New Town. Revive the 1993 Fuji Phototrail with your film camera." },
      { property: "og:title", content: "Plaque Hunt — Edinburgh Red Trail" },
      { property: "og:description", content: "Revive the 1993 Fuji Phototrail with your film camera." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const KEY = "plaque-hunt:red";

type Pos = { lat: number; lng: number };
function metres(a: Pos, b: Pos) {
  const R = 6371000, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const fmt = (m: number) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1)} km`);

function Index() {
  const [found, setFound] = useState<number[]>([]);
  const [open, setOpen] = useState<number | null>(1);
  const [pos, setPos] = useState<Pos | null>(null);
  const [gps, setGps] = useState<"off" | "seeking" | "on" | "denied">("off");

  const startGps = () => {
    if (!("geolocation" in navigator)) { setGps("denied"); return; }
    setGps("seeking");
    navigator.geolocation.watchPosition(
      (p) => { setPos({ lat: p.coords.latitude, lng: p.coords.longitude }); setGps("on"); },
      () => setGps("denied"),
      { enableHighAccuracy: true, maximumAge: 10000 },
    );
  };
  const nearest = pos
    ? redTrail.filter((s) => !found.includes(s.n)).map((s) => ({ s, d: metres(pos, s) })).sort((a, b) => a.d - b.d)[0]
    : undefined;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setFound(JSON.parse(raw) as number[]);
    } catch { /* ignore */ }
  }, []);

  const toggle = (n: number) => {
    setFound((prev) => {
      const next = prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n];
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  };

  const total = redTrail.length;
  const pct = (found.length / total) * 100;

  return (
    <main className="mx-auto max-w-xl px-4 pb-24">
      <header className="pt-10 pb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Plaque Hunt · Edinburgh</p>
        <h1 className="font-display mt-2 text-5xl font-extrabold leading-none">The Red Trail</h1>
        <p className="mt-1 text-sm text-muted-foreground">New Town · 10 stops</p>
        <div className="mt-6 space-y-3 border-l-4 border-brass pl-4 text-sm leading-relaxed">
          <p>
            In 1993 Fuji laid a <strong>Phototrail</strong> across Edinburgh: brass plaques set into the
            pavement, each marking a spot where the city lines up into a perfect picture.
          </p>
          <p>
            Most people walk straight over them. Find each plaque, stand on it, and face the direction
            the lettering reads — that's your frame. Load a roll and go.
          </p>
        </div>
      </header>

      <div className="sticky top-0 z-10 -mx-4 border-b border-border bg-background/95 px-4 py-3 backdrop-blur-sm">
        <div className="flex items-baseline justify-between">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Plaques found</span>
          <span className="font-display text-2xl font-extrabold" data-testid="progress">{found.length}/{total}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-primary transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-2 text-xs">
          {gps === "off" && <button onClick={startGps} className="rounded border border-primary px-3 py-1 font-semibold text-primary">📍 Use my location</button>}
          {gps === "seeking" && <span className="text-muted-foreground">Finding you…</span>}
          {gps === "denied" && <span className="text-muted-foreground">Location unavailable — allow location access in your browser settings.</span>}
          {gps === "on" && nearest && <span data-testid="nearest">Nearest unfound: <strong>{nearest.s.n}. {nearest.s.title}</strong> · {fmt(nearest.d)}</span>}
        </div>
        {found.length === total && <p className="mt-2 text-sm text-secondary font-semibold">Red Trail complete. Get that roll developed!</p>}
      </div>

      <ol className="mt-6 space-y-3">
        {redTrail.map((s) => (
          <StopCard key={s.n} stop={s} isFound={found.includes(s.n)} isOpen={open === s.n} distance={pos ? metres(pos, s) : null}
            onOpen={() => setOpen(open === s.n ? null : s.n)} onToggle={() => toggle(s.n)} />
        ))}
      </ol>

      <section className="mt-10 rounded border border-dashed border-border p-4 text-sm text-muted-foreground">
        <p><span className="font-semibold text-foreground">Coming later:</span> Blue Trail (Old Town, 11 stops) and Green Trail (out of town, 4 stops).</p>
      </section>
    </main>
  );
}

function StopCard({ stop, isFound, isOpen, onOpen, onToggle, distance }: { stop: Stop; distance: number | null; isFound: boolean; isOpen: boolean; onOpen: () => void; onToggle: () => void }) {
  return (
    <li className={`rounded border bg-card ${isFound ? "border-secondary" : "border-border"}`}>
      <button onClick={onOpen} aria-expanded={isOpen} className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-4 text-left">
        <span className={`font-display grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg font-extrabold ${isFound ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground"}`}>
          {isFound ? "✓" : stop.n}
        </span>
        <span className="min-w-0">
          <span className="font-display block text-lg font-semibold leading-tight">{stop.title}</span>
          <span className="block truncate text-xs text-muted-foreground">{stop.area}{distance !== null && ` · ${fmt(distance)} away`}</span>
        </span>
        <span className="text-muted-foreground">{isOpen ? "−" : "+"}</span>
      </button>
      {isOpen && (
        <div className="space-y-3 border-t border-border px-4 py-4 text-sm leading-relaxed">
          <Field label="Look for">{stop.lookFor}</Field>
          <Field label="Where to stand">{stop.stand}</Field>
          <Field label="Best light">{stop.light}</Field>
          <div className="rounded bg-muted p-3">
            <Field label="Film">{stop.film}</Field>
            <p className="mt-1 text-xs">{stop.settings}</p>
          </div>
          <a href={`https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${stop.lat},${stop.lng}`} target="_blank" rel="noreferrer"
            className="block w-full rounded border border-border py-2 text-center text-xs font-semibold uppercase tracking-widest">
            Walking directions ↗
          </a>
          <button onClick={onToggle}
            className={`w-full rounded py-3 font-semibold uppercase tracking-widest ${isFound ? "border border-secondary text-secondary" : "bg-primary text-primary-foreground"}`}>
            {isFound ? "Stamped ✓ — undo" : "Stamp: plaque found"}
          </button>
        </div>
      )}
    </li>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.25em] text-primary">{label}</p>
      <p>{children}</p>
    </div>
  );
}
