/* eslint-disable @next/next/no-img-element */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt =
  "Fluent Media Player — Local-first Windows movie library and video player built with Rust";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function loadPngDataUri(relativePath: string): string {
  const fullPath = join(process.cwd(), "public", relativePath);
  const buffer = readFileSync(fullPath);
  return `data:image/png;base64,${buffer.toString("base64")}`;
}

export default async function OpenGraphImage() {
  const logoSrc = loadPngDataUri("images/logo-transparent.png");
  const screenshotSrc = loadPngDataUri("screenshots/screenshot-1.png");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#0D0D0D",
          padding: "56px",
          color: "#F5F5F5",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "48%",
            height: "100%",
            paddingRight: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <img
              src={logoSrc}
              width={48}
              height={48}
              alt="Fluent Media Player logo"
              style={{ borderRadius: "8px" }}
            />
            <span style={{ fontSize: "24px", fontWeight: 600, color: "#F5F5F5" }}>
              Fluent Media Player
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                borderRadius: "999px",
                border: "1px solid rgba(0,120,212,0.45)",
                backgroundColor: "rgba(0,120,212,0.14)",
                color: "#6CB8FF",
                fontSize: "16px",
                fontWeight: 500,
                alignSelf: "flex-start",
              }}
            >
              Windows 10/11 x64 · Built with Rust
            </div>

            <div
              style={{
                fontSize: "52px",
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#F5F5F5",
              }}
            >
              Your Personal Cinema. Completely Local.
            </div>

            <div
              style={{
                fontSize: "20px",
                lineHeight: 1.45,
                color: "#A1A1AA",
              }}
            >
              Local movie library manager &amp; offline video player powered by Rust, libVLC, and SQLite.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              fontSize: "16px",
              color: "#71717A",
            }}
          >
            <span>Installer &amp; Portable</span>
            <span>·</span>
            <span>No Account Required</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: "52%",
            height: "100%",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "8px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.14)",
              backgroundColor: "#161616",
              boxShadow: "0 24px 60px rgba(0,0,0,0.65)",
            }}
          >
            <img
              src={screenshotSrc}
              width={560}
              height={387}
              alt="Fluent Media Player interface preview"
              style={{ borderRadius: "6px", objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
