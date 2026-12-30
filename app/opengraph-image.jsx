import { ImageResponse } from "next/og";

export const alt = "AuraCare";
export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0D9488",
        }}
      >
        <svg width="460" height="460" viewBox="0 0 44 44" fill="none">
          <rect width="44" height="44" rx="13" fill="#0D9488" />
          <rect
            x="4.5"
            y="4.5"
            width="35"
            height="35"
            rx="10"
            stroke="white"
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />
          <rect x="19.5" y="12.5" width="5" height="19" rx="2.5" fill="white" />
          <rect x="12.5" y="19.5" width="19" height="5" rx="2.5" fill="white" />
          <circle cx="22" cy="22" r="1.6" fill="#0D9488" />
          <path
            d="M35.5 6.5L36.25 8.75L38.5 9.5L36.25 10.25L35.5 12.5L34.75 10.25L32.5 9.5L34.75 8.75L35.5 6.5Z"
            fill="white"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
