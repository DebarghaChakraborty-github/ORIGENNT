"use client";

import LeafletWorldMap, { type MapPin } from "../../web-digital/_components/LeafletWorldMap";
import { useV2 } from "./V2Provider";

/* MAP_PINS and the marker/popup templates of the old web_digital_v2.html, word for word. */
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
    body: "Operations hub. Multiple active clients across Odisha. Full-stack web, AI automation, and consulting.",
  },
  {
    id: "mum",
    city: "Mumbai",
    country: "India",
    flag: "🇮🇳",
    region: "india",
    type: "gold",
    lat: 19.076,
    lng: 72.8777,
    body: "3 active clients. E-commerce and corporate website projects. Billed in INR.",
  },
  {
    id: "del",
    city: "New Delhi",
    country: "India",
    flag: "🇮🇳",
    region: "india",
    type: "gold",
    lat: 28.6139,
    lng: 77.209,
    body: "2 active clients. Corporate platforms and AI automation systems.",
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
  `<div style="width:${size}px;height:${size}px;background:${color};border-radius:50%;border:2.5px solid #fff;box-shadow:0 2px 12px rgba(0,0,0,.6);"></div>`;

// old CTA: onclick="openEnquiry()" → data-pin + delegated click
const popupHtml = (pin: MapPin) =>
  `<div class="map-popup"><div class="mp-city">${pin.flag} ${pin.city}</div><div class="mp-country">${pin.country}</div><div class="mp-body">${pin.body}</div><button class="mp-cta" data-pin="${pin.id}">Start a Project Here →</button></div>`;

export default function WorldMap() {
  const { openEnquiry } = useV2();
  return (
    <LeafletWorldMap
      pins={MAP_PINS}
      center={[20, 20]}
      markerHtml={markerHtml}
      popupHtml={popupHtml}
      onCta={() => openEnquiry()}
    />
  );
}
