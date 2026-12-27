import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "CottonCraft Studio", short_name: "CottonCraft", description: "কটন কর্ডের পণ্য বানানোর ধাপে ধাপে গাইড", start_url: "/", display: "standalone", background_color: "#f7f3ea", theme_color: "#f7f3ea", lang: "bn", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
