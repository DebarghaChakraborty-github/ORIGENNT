"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { useExternalScript } from "@/lib/use-external-script";

/*
 * "Global presence" map of web_digital.html / web_digital_v2.html: region filter buttons (.map-filters) and the
 * Leaflet map (#mapContainer > #leafletMap). Same init as the old scripts: created the first time #world-map
 * is 10% visible, CARTO dark tiles, divIcon pins, popups, fitBounds per region. Popup HTML comes from the
 * page (each old page had its own template); the popup's CTA button is handled by a delegated click instead
 * of its old inline onclick.
 */

export type MapPin = {
  id: string;
  city: string;
  country: string;
  flag: string;
  region: string;
  type: string;
  lat: number;
  lng: number;
  body: string;
};

/* eslint-disable @typescript-eslint/no-explicit-any -- Leaflet is a CDN global without types here */
type LeafletGlobal = any;

const LEAFLET = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
const FILTERS: [string, string][] = [
  ["all", "All Locations"],
  ["india", "India"],
  ["uk", "United Kingdom"],
  ["uae", "UAE"],
  ["us", "USA"],
  ["asia", "Asia Pacific"],
];
const REGION_BOUNDS: Record<string, [[number, number], [number, number]]> = {
  all: [
    [65, -30],
    [5, 160],
  ],
  india: [
    [35, 65],
    [5, 100],
  ],
  uk: [
    [56, -6],
    [50, 3],
  ],
  uae: [
    [27, 50],
    [22, 60],
  ],
  us: [
    [50, -130],
    [25, -65],
  ],
  asia: [
    [5, 95],
    [-40, 155],
  ],
};

type Props = {
  pins: MapPin[];
  center: [number, number];
  /** HTML of the divIcon for a pin type, as the old makeMarkerIcon() built it. */
  markerHtml: (type: string, size: number, color: string) => string;
  /** Popup HTML; its CTA must be `<button class="mp-cta" data-pin="<id>">`. */
  popupHtml: (pin: MapPin) => string;
  onCta: (pin: MapPin) => void;
  /** web_digital.html had data-filter attributes on the buttons; web_digital_v2.html did not. */
  dataFilterAttr?: boolean;
};

export default function LeafletWorldMap({ pins, center, markerHtml, popupHtml, onCta, dataFilterAttr }: Props) {
  const ready = useExternalScript(LEAFLET);
  const [filter, setFilter] = useState("all");
  const [visible, setVisible] = useState(false);
  const mapRef = useRef<LeafletGlobal>(null);
  const markers = useRef<LeafletGlobal[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const cb = useRef({ pins, markerHtml, popupHtml, onCta });
  useEffect(() => {
    cb.current = { pins, markerHtml, popupHtml, onCta };
  });

  // Init map when section scrolls into view
  useEffect(() => {
    const section = document.getElementById("world-map");
    if (!section) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.1 },
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  const render = useCallback((f: string) => {
    const L = (window as unknown as { L: LeafletGlobal }).L;
    const map = mapRef.current;
    if (!L || !map) return;
    markers.current.forEach((m) => map.removeLayer(m));
    markers.current = [];
    cb.current.pins.forEach((pin) => {
      if (f !== "all" && pin.region !== f) return;
      const size = pin.type === "prospect" ? 10 : 16;
      const color = pin.type === "red" ? "#CC2229" : pin.type === "gold" ? "#c9a84c" : "rgba(255,255,255,0.6)";
      const icon = L.divIcon({
        className: "",
        html: cb.current.markerHtml(pin.type, size, color),
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -(size / 2 + 8)],
      });
      const marker = L.marker([pin.lat, pin.lng], { icon });
      marker.bindPopup(cb.current.popupHtml(pin), { maxWidth: 260, minWidth: 220 });
      marker.addTo(map);
      markers.current.push(marker);
    });
    // Fly to region
    if (REGION_BOUNDS[f]) map.fitBounds(REGION_BOUNDS[f], { padding: [30, 30] });
  }, []);

  useEffect(() => {
    if (!ready || !visible || mapRef.current) return;
    const L = (window as unknown as { L: LeafletGlobal }).L;
    const map = L.map("leafletMap", {
      center,
      zoom: 2,
      minZoom: 2,
      maxZoom: 6,
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: false,
    });
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", { maxZoom: 19 }).addTo(map);
    mapRef.current = map;
    render("all");
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, like the old observer
  }, [ready, visible]);

  useEffect(
    () => () => {
      mapRef.current?.remove();
      mapRef.current = null;
      markers.current = [];
    },
    [],
  );

  // popup CTA (old: onclick="openMapLead(…)" / onclick="openEnquiry()" inside the popup HTML)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as Element | null)?.closest<HTMLElement>(".mp-cta");
      if (!btn) return;
      const pin = cb.current.pins.find((p) => p.id === btn.dataset.pin);
      if (pin) cb.current.onCta(pin);
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, []);

  const filterMap = (f: string) => {
    setFilter(f);
    render(f);
  };

  return (
    <>
      <div className="map-filters">
        {FILTERS.map(([f, label], i) => (
          <Fragment key={f}>
            {i > 0 && " "}
            <button
              className={`mf-btn${filter === f ? " active" : ""}`}
              data-filter={dataFilterAttr ? f : undefined}
              onClick={() => filterMap(f)}
            >
              {label}
            </button>
          </Fragment>
        ))}
      </div>
      <div className="map-container" id="mapContainer" ref={containerRef}>
        <div id="leafletMap"></div>
      </div>
    </>
  );
}
