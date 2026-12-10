import type { MetadataRoute } from "next";
import { SECTIONS } from "@/content/sections";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://felipeprono.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...SECTIONS.map((s) => ({ url: `${SITE_URL}${s.path}`, priority: 0.8 })),
    { url: `${SITE_URL}/cv`, priority: 0.6 },
  ];
}
