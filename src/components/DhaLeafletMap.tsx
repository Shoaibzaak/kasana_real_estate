"use client";

import { useEffect, useRef } from "react";
import { agency, sectors as codeSectors, type Sector } from "@/data/site";
import "leaflet/dist/leaflet.css";

/**
 * DHA Gujranwala — interactive Leaflet map (same approach as the
 * Capital / BAAB sites).
 *
 * OpenStreetMap streets + Esri satellite base layers. Sector markers are
 * APPROXIMATE positions arranged per DHA Gujranwala's Provisional Zoning
 * Plan — confirm the exact plot location with us before visiting.
 * Centre: DHA Gujranwala, lat 32.2856, lon 74.1229.
 *
 * Prices / sizes in popups come from the site's own sector data
 * (shared DHA pricing sheet when the page passes it).
 */

interface SectorPin {
  key: string;
  label: string;
  short: string;
  lat: number;
  lon: number;
  office?: boolean;
  /** Prefix used to match rows in sectors (e.g. "Sector A"). */
  match?: string;
  blurb?: string;
}

const PINS: SectorPin[] = [
  { key: "dha-office", label: "DHA Office", short: "DHA", lat: 32.29, lon: 74.13, office: true, blurb: "DHA Gujranwala Head Office, Main Boulevard" },
  { key: "a", label: "Sector A", short: "A", lat: 32.2945, lon: 74.135, match: "Sector A" },
  { key: "b", label: "Sector B", short: "B", lat: 32.2745, lon: 74.145, match: "Sector B" },
  { key: "c", label: "Sector C", short: "C", lat: 32.294, lon: 74.12, match: "Sector C" },
  { key: "d", label: "Sector D", short: "D", lat: 32.286, lon: 74.128, match: "Sector D" },
  { key: "e", label: "Sector E", short: "E", lat: 32.282, lon: 74.138, match: "Sector E" },
  { key: "g", label: "Sector G", short: "G", lat: 32.293, lon: 74.108, match: "Sector G" },
  { key: "h", label: "Sector H", short: "H", lat: 32.288, lon: 74.118 },
  { key: "j", label: "Sector J", short: "J", lat: 32.284, lon: 74.148, match: "Sector J" },
  { key: "k", label: "Sector K", short: "K", lat: 32.293, lon: 74.095, match: "Sector K" },
  { key: "l", label: "Sector L", short: "L", lat: 32.284, lon: 74.098, match: "Sector L" },
  { key: "m", label: "Sector M", short: "M", lat: 32.273, lon: 74.13, match: "Sector M" },
  { key: "q", label: "Sector Q", short: "Q", lat: 32.273, lon: 74.1, match: "Sector Q" },
  { key: "exec", label: "Executive Block", short: "EX", lat: 32.283, lon: 74.133, match: "Executive Block" },
  { key: "rachna", label: "Rachna Villas", short: "RV", lat: 32.296, lon: 74.14, blurb: "Gated villa community near Sector A" },
  { key: "ary", label: "ARY Laguna", short: "AL", lat: 32.27, lon: 74.096, blurb: "Residential enclave near Sector Q" },
  { key: "cz1", label: "Commercial Zone 1", short: "CZ1", lat: 32.292, lon: 74.14, match: "Commercial Zone 1", blurb: "Commercial plots near the Northern Entrance, adjoining Sector A" },
  { key: "cz2", label: "Commercial Zone 2", short: "CZ2", lat: 32.2785, lon: 74.1435, match: "Commercial Zone 2", blurb: "Commercial plots on Main Boulevard" },
  { key: "cz3", label: "Commercial Zone 3", short: "CZ3", lat: 32.2815, lon: 74.13, match: "Commercial Zone 3", blurb: "Commercial plots on Main Boulevard, next to the Executive Block" },
];

function popupHtml(pin: SectorPin, sectors: Sector[]): string {
  const rows = pin.match ? sectors.filter((s) => s.sector.startsWith(pin.match as string)) : [];
  let body = "";
  if (rows.length > 0) {
    body = rows
      .map((r) => `<p style="margin:4px 0 0"><strong>${r.sector}</strong> (${r.sizes})<br/>${r.priceNote}</p>`)
      .join("");
  } else if (!pin.office) {
    body = `<p style="margin:4px 0 0">Ask us for the live rate.</p>`;
  }
  if (pin.blurb) body += `<p style="margin:4px 0 0;color:#525252">${pin.blurb}</p>`;
  body += `<p style="margin:6px 0 0"><strong>Kasana Real Estate:</strong> ${agency.phoneDisplay}</p>`;
  return `<div style="min-width:200px;max-width:260px"><strong style="font-size:15px">${pin.label}</strong>${body}<p style="margin:6px 0 0;font-size:12px;color:#737373">Indicative prices. Confirm the live rate with us.</p></div>`;
}

export default function DhaLeafletMap({ sectors }: { sectors?: Sector[] }) {
  const data = sectors ?? codeSectors;
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | null = null;
    let cancelled = false;

    (async () => {
      const L = await import("leaflet");
      if (cancelled || !mapRef.current) return;

      const streets = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      });
      const satellite = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 19, attribution: "Esri, Maxar, Earthstar Geographics" }
      );

      map = L.map(mapRef.current, {
        center: [32.2856, 74.1229],
        zoom: 14,
        layers: [streets],
        scrollWheelZoom: false,
      });
      L.control.scale().addTo(map);
      L.control.layers({ Streets: streets, Satellite: satellite }).addTo(map);

      for (const pin of PINS) {
        const bg = pin.office ? "#111111" : "#c9a227";
        const fg = pin.office ? "#e8c766" : "#111111";
        const icon = L.divIcon({
          className: "",
          html:
            `<div style="display:flex;align-items:center;justify-content:center;min-width:30px;height:30px;padding:0 6px;border-radius:9999px;background:${bg};color:${fg};font-weight:800;font-size:12px;border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35);white-space:nowrap">${pin.short}</div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15],
          popupAnchor: [0, -16],
        });
        L.marker([pin.lat, pin.lon], { icon }).addTo(map).bindPopup(popupHtml(pin, data));
      }
    })();

    return () => {
      cancelled = true;
      if (map) {
        map.remove();
        map = null;
      }
    };
  }, [data]);

  return (
    <div>
      <div
        ref={mapRef}
        className="h-[380px] w-full overflow-hidden rounded-[24px] ring-1 ring-gold-500/40 md:h-[520px]"
        role="application"
        aria-label="Interactive map of DHA Gujranwala sectors"
      />
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-600">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3.5 w-3.5 rounded-full" style={{ background: "#c9a227" }} /> Sector / zone
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3.5 w-3.5 rounded-full" style={{ background: "#111111" }} /> DHA Office
        </span>
      </div>
      <p className="mt-2 text-sm text-neutral-500">
        Interactive map powered by Leaflet with OpenStreetMap streets and Esri satellite imagery.
        Tap a marker to see that sector&apos;s plot sizes and indicative prices. Sector markers are
        approximate — confirm the exact plot location with us before visiting.
      </p>
    </div>
  );
}
