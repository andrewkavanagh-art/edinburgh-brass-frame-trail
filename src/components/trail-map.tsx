import { useEffect, useRef } from "react";
import L from "leaflet";
import { redTrail } from "@/data/red-trail";

export default function TrailMap() {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!container.current) return;
    const map = L.map(container.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
    const points: L.LatLngTuple[] = redTrail.map((s) => [s.lat, s.lng]);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);
    const brass = getComputedStyle(document.documentElement).getPropertyValue("--brass").trim();
    L.polyline(points, { color: brass, weight: 2, opacity: 1, dashArray: "4 5" }).addTo(map);
    redTrail.forEach((stop) => {
      L.marker([stop.lat, stop.lng], {
        icon: L.divIcon({ className: "trail-pin", html: `<span>${stop.n}</span>`, iconSize: [28, 28], iconAnchor: [14, 14] }),
        title: `${stop.n}. ${stop.title}`,
      }).addTo(map).bindPopup(`${stop.n}. ${stop.title}`);
    });
    map.fitBounds(L.latLngBounds(points), { padding: [30, 30] });
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(container.current);
    return () => { observer.disconnect(); map.remove(); };
  }, []);
  return <div ref={container} className="trail-map" aria-label="Map of the ten Red Trail stops" />;
}