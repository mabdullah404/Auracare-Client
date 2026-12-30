export default function manifest() {
  return {
    name: "AuraCare — Telehealth & Specialist Care",
    short_name: "AuraCare",
    description:
      "Book BMDC-verified medical specialists, inspect live consultation slots, and get 24/7 AI health triage.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0B1120",
    theme_color: "#0D9488",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any maskable",
      },
    ],
  };
}
