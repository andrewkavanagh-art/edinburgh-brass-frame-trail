import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { MapPin, ArrowUpRight, ChevronDown, Check, Download, Share2, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroPhotograph, photographs, stopPhotographs, type TrailPhoto } from "@/data/trail-photographs";

const TrailMap = lazy(() => import("@/components/trail-map"));
import { redTrail, type Stop } from "@/data/red-trail";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Plaque Hunt — Edinburgh Red Trail" },
      { name: "description", content: "Ten brass plaques, ten classic views of Edinburgh's New Town. Revive the 1993 Fuji Phototrail with your film camera." },
      { property: "og:title", content: "Plaque Hunt — Edinburgh Red Trail" },
      { property: "og:description", content: "Revive the 1993 Fuji Phototrail with your film camera." },
      { property: "og:type", content: "website" },
      ...(heroPhotograph ? [{ property: "og:image", content: heroPhotograph.url }, { name: "twitter:image", content: heroPhotograph.url }] : []),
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

export function Index() {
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
  const [completionDate, setCompletionDate] = useState("");
  useEffect(() => {
    if (found.length !== total) return;
    const saved = localStorage.getItem(`${KEY}:completed`);
    const date = saved || new Date().toISOString();
    if (!saved) localStorage.setItem(`${KEY}:completed`, date);
    setCompletionDate(date);
  }, [found.length, total]);

  return (
    <main>
      <header className="hero">
        {heroPhotograph && <img src={heroPhotograph.url} alt="Edinburgh's Dean Village beside the Water of Leith" fetchPriority="high" />}
        <div className="hero-copy">
          <p className="editorial-label text-primary">PLAQUE HUNT · EDINBURGH</p>
          <h1 className="font-display">The Red Trail</h1>
          <p className="text-sm text-foreground">New Town · 10 stops</p>
          <div className="hero-intro text-foreground">
            <p>In 1993 Fuji laid a <strong>Phototrail</strong> across Edinburgh: brass plaques set into the pavement, each marking a spot where the city lines up into a perfect picture.</p>
            <p className="mt-3">Most people walk straight over them. Find each plaque, stand on it, and face the direction the lettering reads — that's your frame. Load a roll and go.</p>
          </div>
        </div>
      </header>

      <section className="progress-band" aria-label="Plaque progress">
        <div className="content-width progress-inner">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="editorial-label">PLAQUES FOUND <span className="ml-2 font-mono text-primary" data-testid="progress">{found.length}/{total}</span></p>
            <Camera size={15} className="text-primary" aria-hidden="true" />
          </div>
          <div className="brass-discs mt-3" aria-label={`${found.length} of ${total} plaques found`}>
            {redTrail.map((s) => <span key={s.n} className={`brass-disc ${found.includes(s.n) ? "found" : ""}`} aria-label={`Plaque ${s.n}: ${found.includes(s.n) ? "found" : "not found"}`}>{s.n}</span>)}
          </div>
          <div className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
            {gps === "off" && <Button onClick={startGps} variant="ghost" size="sm" className="h-8 rounded-none px-0 text-[11px] text-primary hover:bg-transparent"><MapPin size={13} /> Use my location</Button>}
            {gps === "seeking" && <span>Finding you…</span>}
            {gps === "denied" && <span>Location unavailable — allow location access in your browser settings.</span>}
            {gps === "on" && nearest && <span data-testid="nearest">Nearest unfound: <strong>{nearest.s.n}. {nearest.s.title}</strong> · {fmt(nearest.d)}</span>}
          </div>
        </div>
      </section>

      <div className="content-width">
        <section className="route-section" aria-labelledby="route-heading">
          <div className="route-heading">
            <div><p className="editorial-label mb-2 text-primary">THE WALK · 01—10</p><h2 id="route-heading" className="font-display">A line through the city</h2></div>
            <div className="text-right text-[11px] leading-loose text-muted-foreground"><span className="font-mono text-foreground">≈ 5 km</span><br />≈ 75 min walking</div>
          </div>
          <ClientOnly fallback={<div className="map-loading" />}><Suspense fallback={<div className="map-loading" />}><TrailMap /></Suspense></ClientOnly>
          <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">Approximate plaque positions · route overview, not turn-by-turn directions. Distance and walking time are estimates, excluding photo stops.</p>
        </section>

        {found.length === total && <CompletionCard date={completionDate} />}

        <div className="mt-8 flex items-center justify-between"><p className="editorial-label text-primary">TEN PLAQUES · TEN FRAMES</p><span className="font-mono text-[10px] text-muted-foreground">EST. 1993</span></div>
        <ol className="stops">
          {redTrail.map((s) => <StopCard key={s.n} stop={s} photo={stopPhotographs[s.n - 1]} isFound={found.includes(s.n)} isOpen={open === s.n} distance={pos ? metres(pos, s) : null} onOpen={() => setOpen(open === s.n ? null : s.n)} onToggle={() => toggle(s.n)} />)}
        </ol>

        <footer className="trail-footer">
          <p className="editorial-label text-primary">THE PHOTOTRAIL CONTINUES</p>
          <div className="footer-trails">
            <div><h2 className="font-display text-2xl">Blue Trail</h2><p className="mt-1 text-[11px] text-muted-foreground">Old Town · 11 stops</p><p className="editorial-label mt-3 text-primary">Coming later</p></div>
            <div><h2 className="font-display text-2xl">Green Trail</h2><p className="mt-1 text-[11px] text-muted-foreground">Out of town · 4 stops</p><p className="editorial-label mt-3 text-primary">Coming later</p></div>
          </div>
          <details className="photo-credits">
            <summary className="cursor-pointer">Photograph credits</summary>
            <p className="mt-3 mb-2">Location studies, not photographs from the exact plaque positions. Cropped and tonally muted.</p>
            {photographs.map((p) => <p key={p.url}><a href={p.source} target="_blank" rel="noreferrer">{p.caption} — {p.credit}</a> · <a href={p.licenseUrl} target="_blank" rel="noreferrer">{p.license}</a></p>)}
          </details>
          <p className="editorial-label mt-8 text-muted-foreground">PLAQUE HUNT · EDINBURGH</p>
        </footer>
      </div>
    </main>
  );
}

function StopCard({ stop, photo, isFound, isOpen, onOpen, onToggle, distance }: { stop: Stop; photo: TrailPhoto | undefined; distance: number | null; isFound: boolean; isOpen: boolean; onOpen: () => void; onToggle: () => void }) {
  return (
    <li id={`stop-${stop.n}`} className={`stop-card ${isFound ? "stamped" : ""}`}>
      <div className="stop-photo">
        {photo && <img src={photo.url} alt={`${photo.caption} — location study, not the exact plaque view`} loading="lazy" decoding="async" />}
        <span className="stop-number">{String(stop.n).padStart(2, "0")}</span>
      </div>
      {photo && <p className="photo-caption">{photo.caption} · location study</p>}
      <Button onClick={onOpen} variant="ghost" aria-expanded={isOpen} aria-controls={`details-${stop.n}`} className="stop-title-button">
        <span className="min-w-0"><span className="font-display stop-title">{stop.title}</span><span className="stop-area">{stop.area}{distance !== null && ` · ${fmt(distance)} away`}</span></span>
        <ChevronDown className={`mt-1 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </Button>
      {isOpen && <div id={`details-${stop.n}`} className="stop-details">
        <Field label="Look for">{stop.lookFor}</Field>
        <Field label="Where to stand">{stop.stand}</Field>
        <Field label="Best light">{stop.light}</Field>
        <div className="film-settings"><p className="editorial-label">FILM & EXPOSURE</p><p>{stop.film}</p><p className="mt-2">{stop.settings}</p></div>
        <Button asChild variant="ghost" className="directions-button"><a href={`https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${stop.lat},${stop.lng}`} target="_blank" rel="noreferrer">Walking directions <ArrowUpRight /></a></Button>
        <Button onClick={onToggle} className={`stamp-button ${isFound ? "is-stamped" : ""}`}>{isFound ? "STAMPED ✓ — UNDO" : "STAMP: PLAQUE FOUND"}</Button>
      </div>}
    </li>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <div className="stop-field"><p className="editorial-label">{label}</p><p>{children}</p></div>;
}

function CompletionCard({ date }: { date: string }) {
  const formatted = date ? new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
  const [error, setError] = useState("");
  const save = async (share: boolean) => {
    setError("");
    const canvas = document.createElement("canvas"); canvas.width = 1200; canvas.height = 800;
    const ctx = canvas.getContext("2d");
    if (!ctx) { setError("Unable to create your keepsake. Please try again."); return; }
    const css = getComputedStyle(document.documentElement);
    ctx.fillStyle = css.getPropertyValue("--background").trim(); ctx.fillRect(0, 0, 1200, 800);
    ctx.strokeStyle = css.getPropertyValue("--brass").trim(); ctx.lineWidth = 2; ctx.strokeRect(40, 40, 1120, 720);
    ctx.fillStyle = css.getPropertyValue("--brass").trim(); ctx.textAlign = "center"; ctx.font = "18px sans-serif";
    ctx.fillText("PLAQUE HUNT · EDINBURGH", 600, 180);
    ctx.fillStyle = css.getPropertyValue("--foreground").trim(); ctx.font = "64px Georgia";
    ctx.fillText("The Red Trail, complete", 600, 330); ctx.font = "22px sans-serif"; ctx.fillText(formatted, 600, 405);
    for (let n = 1; n <= 10; n++) {
      const x = 240 + (n - 1) * 80; ctx.fillStyle = css.getPropertyValue("--brass").trim(); ctx.beginPath(); ctx.arc(x, 510, 23, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = css.getPropertyValue("--background").trim(); ctx.font = "17px monospace"; ctx.fillText(String(n), x, 516);
    }
    ctx.fillStyle = css.getPropertyValue("--foreground").trim(); ctx.font = "16px sans-serif"; ctx.fillText("New Town · 10 plaques found · Fuji Phototrail 1993", 600, 650);
    canvas.toBlob(async (blob) => {
      if (!blob) { setError("Unable to create your keepsake. Please try again."); return; }
      const file = new File([blob], "the-red-trail-complete.png", { type: "image/png" });
      if (share && navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file], title: "The Red Trail, complete" }); return; }
        catch (e) { if (e instanceof Error && e.name === "AbortError") return; }
      }
      const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  };
  return <section className="keepsake" aria-label="Trail complete">
    <Check className="mx-auto mb-5 text-primary" size={22} />
    <p className="editorial-label mb-3 text-primary">10 / 10 · ALL PLAQUES FOUND</p>
    <h2 className="font-display">The Red Trail, complete</h2>
    <p className="mt-4 font-mono text-xs text-muted-foreground">{formatted}</p>
    <div className="mt-7 flex flex-wrap justify-center gap-3">
      <Button variant="outline" onClick={() => save(false)} className="rounded-none border-primary text-primary shadow-none"><Download /> Save keepsake</Button>
      <Button variant="ghost" onClick={() => save(true)} className="rounded-none text-primary"><Share2 /> Share</Button>
    </div>
    {error && <p role="alert" className="mt-3 text-xs">{error}</p>}
  </section>;
}
