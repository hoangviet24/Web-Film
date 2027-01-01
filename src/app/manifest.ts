import type { MetadataRoute } from "next";
import { PRODUCT } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: PRODUCT.name,
    short_name: "Fluent Player",
    description:
      "A free, local-first Windows movie library manager and video player built entirely in Rust.",
    start_url: "/",
    display: "browser",
    background_color: "#0D0D0D",
    theme_color: "#0078D4",
    icons: [
      {
        src: "/images/logo.png",
        sizes: "501x498",
        type: "image/png",
      },
      {
        src: "/images/logo-transparent.png",
        sizes: "1024x1024",
        type: "image/png",
      },
    ],
  };
}
