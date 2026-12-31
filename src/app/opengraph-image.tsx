import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { contact, profile } from "@/data/profile";

export const alt = `${profile.name} – General & Laparoscopic Surgeon in Lahore`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/dr-kamran.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f7f5f0" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", width: 720 }}>
          <div style={{ display: "flex", color: "#a97a2f", fontSize: 22, letterSpacing: 3, textTransform: "uppercase" }}>
            General &amp; Laparoscopic Surgeon · Lahore
          </div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 64, fontWeight: 700, lineHeight: 1.05, color: "#0f2233" }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 26, color: "#0b5e5a" }}>
            Professor of Surgery · AIMC / Jinnah Hospital
          </div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 24, color: "#44566a" }}>
            Former Principal, Narowal Medical College
          </div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 22, color: "#44566a" }}>
            {profile.qualifications.join(" · ")}
          </div>
          <div style={{ display: "flex", marginTop: 34, alignSelf: "flex-start", background: "#0b5e5a", color: "white", fontSize: 28, fontWeight: 700, padding: "14px 28px", borderRadius: 999 }}>
            Book: {contact.phoneDisplay}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={480} height={630} style={{ objectFit: "cover", objectPosition: "50% 30%" }} alt="" />
      </div>
    ),
    size,
  );
}
