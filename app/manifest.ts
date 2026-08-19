import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Avenra — Growth Agency",
    short_name: "Avenra",
    description: "Avenra builds magnetic brands and digital experiences for ambitious teams.",
    start_url: "/",
    display: "browser",
    background_color: "#f5f2eb",
    theme_color: "#0c2017",
  };
}
