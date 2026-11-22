"use client";

import { useDigital } from "./DigitalProvider";
import LeafletWorldMap, { type MapPin } from "./LeafletWorldMap";

/* MAP_PINS and the marker/popup templates of the old web_digital.html, word for word. */
const MAP_PINS: MapPin[] = [
  {
    id: "bbsr",
    city: "Bhubaneswar",
    country: "India",
    flag: "🇮🇳",
    region: "india",
    type: "red",
    lat: 20.2961,
    lng: 85.8245,
    body: "ORIGENNT HQ. Primary development hub. 8+ active client projects. Management consulting + web delivery.",
  },
  {
    id: "mum",
    city: "Mumbai",
    country: "India",
    flag: "🇮🇳",
    region: "india",
    type: "red",
    lat: 19.076,
    lng: 72.8777,
    body: "3 active clients. E-commerce & corporate site projects. Financial sector focus.",
  },
  {
    id: "blr",
    city: "Bengaluru",
    country: "India",
    flag: "🇮🇳",
    region: "india",
    type: "red",
    lat: 12.9716,
    lng: 77.5946,
    body: "2 active projects. Technology sector. Full-stack web application and SaaS platform.",
  },
  {
    id: "del",
    city: "New Delhi",
    country: "India",
    flag: "🇮🇳",
    region: "india",
    type: "red",
    lat: 28.6139,
    lng: 77.209,
    body: "Corporate site + AI automation for 2 clients. MSME sector.",
  },
  {
    id: "hyd",
    city: "Hyderabad",
    country: "India",
    flag: "🇮🇳",
    region: "india",
    type: "gold",
    lat: 17.385,
    lng: 78.4867,
    body: "1 active project. Healthcare website. Completed WooCommerce store.",
  },
  {
    id: "che",
    city: "Chennai",
    country: "India",
    flag: "🇮🇳",
    region: "india",
    type: "gold",
    lat: 13.0827,
    lng: 80.2707,
    body: "Prospect. Enquiry received for corporate Next.js site.",
  },
  {
    id: "lon",
    city: "London",
    country: "United Kingdom",
    flag: "🇬🇧",
    region: "uk",
    type: "red",
    lat: 51.5074,
    lng: -0.1278,
    body: "2 active UK clients. Full-stack web application + corporate site. Billed in GBP.",
  },
  {
    id: "man",
    city: "Manchester",
    country: "United Kingdom",
    flag: "🇬🇧",
    region: "uk",
    type: "gold",
    lat: 53.4808,
    lng: -2.2426,
    body: "1 prospect. E-commerce enquiry received. Retail sector.",
  },
  {
    id: "dxb",
    city: "Dubai",
    country: "United Arab Emirates",
    flag: "🇦🇪",
    region: "uae",
    type: "red",
    lat: 25.2048,
    lng: 55.2708,
    body: "1 active client. Luxury brand corporate site + AI automation. Billed in AED.",
  },
  {
    id: "abu",
    city: "Abu Dhabi",
    country: "United Arab Emirates",
    flag: "🇦🇪",
    region: "uae",
    type: "prospect",
    lat: 24.4539,
    lng: 54.3773,
    body: "Prospect. Real estate sector enquiry pending.",
  },
  {
    id: "nyc",
    city: "New York",
    country: "United States",
    flag: "🇺🇸",
    region: "us",
    type: "gold",
    lat: 40.7128,
    lng: -74.006,
    body: "1 active US client. SaaS platform development. Billed in USD.",
  },
  {
    id: "sf",
    city: "San Francisco",
    country: "United States",
    flag: "🇺🇸",
    region: "us",
    type: "prospect",
    lat: 37.7749,
    lng: -122.4194,
    body: "Prospect. Technology startup enquiry received.",
  },
  {
    id: "sg",
    city: "Singapore",
    country: "Singapore",
    flag: "🇸🇬",
    region: "asia",
    type: "gold",
    lat: 1.3521,
    lng: 103.8198,
    body: "1 active client. E-commerce platform. Southeast Asia expansion focus.",
  },
  {
    id: "syd",
    city: "Sydney",
    country: "Australia",
    flag: "🇦🇺",
    region: "asia",
    type: "prospect",
    lat: -33.8688,
    lng: 151.2093,
    body: "Prospect. B2B e-commerce enquiry received.",
  },
];

const markerHtml = (type: string, size: number, color: string) =>
  `<div class="pin-marker-${type}" style="width:${size}px;height:${size}px;background:${color};border-radius:50%;border:2.5px solid #fff;box-shadow:0 2px 12px rgba(0,0,0,.6);"></div>`;

// old CTA: onclick="openMapLead('${pin.city}, ${pin.country}', '${pin.flag}')" → data-pin + delegated click
const popupHtml = (pin: MapPin) => `
      <div class="map-popup">
        <div class="mp-city">${pin.flag} ${pin.city}</div>
        <div class="mp-country">${pin.country}</div>
        <div class="mp-body">${pin.body}</div>
        <button class="mp-cta" data-pin="${pin.id}">Start a Project Here →</button>
      </div>`;

export default function WorldMap() {
  const { openMapLead } = useDigital();
  return (
    <LeafletWorldMap
      pins={MAP_PINS}
      center={[20, 10]}
      markerHtml={markerHtml}
      popupHtml={popupHtml}
      onCta={(pin) => openMapLead(`${pin.city}, ${pin.country}`, pin.flag)}
      dataFilterAttr
    />
  );
}
