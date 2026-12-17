import { coordsForSector } from "@/data/site";

/**
 * Per-sector map for /dha-sectors: lazy-loaded OpenStreetMap embed centred
 * on the sector's approximate coordinates (same positions as the gold pins
 * on the home Leaflet map), with a marker. 16 lightweight iframes with
 * loading="lazy" instead of 16 full Leaflet instances.
 */
export default function SectorMap({ sector }: { sector: string }) {
  const { lat, lon } = coordsForSector(sector);
  const dLat = 0.006;
  const dLon = 0.009;
  const bbox = `${lon - dLon},${lat - dLat},${lon + dLon},${lat + dLat}`;
  const embed = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
  const openUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
  return (
    <div>
      <div className="relative h-56 w-full overflow-hidden rounded-xl ring-1 ring-gold-500/40 bg-cream sm:h-64">
        <iframe
          src={embed}
          title={`Map of ${sector}, DHA Gujranwala (approximate location)`}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-bold text-gold-300">
          {sector}
        </span>
      </div>
      <p className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-neutral-500">
        <span>Approximate sector location</span>
        <a href={openUrl} target="_blank" rel="noreferrer" className="font-bold text-gold-700 underline underline-offset-2">
          Open in Maps
        </a>
      </p>
    </div>
  );
}
