import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Gaming Station — PS5 Game Zone & Rentals",
    short_name: "Gaming Station",
    description:
      "PS5 gaming from ₹49/hour, Logitech G29 racing sim, multiplayer lounge and PS5 home rentals in V.V. Nagar, Anand.",
    start_url: "/",
    display: "standalone",
    background_color: "#07070D",
    theme_color: "#07070D",
    icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
