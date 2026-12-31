import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profile.name,
    short_name: profile.shortName,
    description: "General & Laparoscopic Surgeon in Lahore",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f5f0",
    theme_color: "#0b5e5a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
