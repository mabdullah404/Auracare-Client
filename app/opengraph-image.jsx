import { ImageResponse } from "next/og";

export const alt = "AuraCare — Next-Gen Telehealth & Specialist Care Booking Platform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0B1120 0%, #0F292A 52%, #0D9488 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Exact AuraCare Emblem + Wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <svg width="76" height="76" viewBox="0 0 44 44" fill="none">
            <rect width="44" height="44" rx="13" fill="#0D9488" />
            <rect
              x="4"
              y="4"
              width="36"
              height="36"
              rx="10.5"
              stroke="white"
              strokeOpacity="0.35"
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
          <div style={{ display: "flex", alignItems: "baseline", fontSize: "52px", fontWeight: 800, letterSpacing: "-0.03em" }}>
            <span style={{ color: "#FFFFFF" }}>Aura</span>
            <span style={{ color: "#5EEAD4" }}>Care</span>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "999px",
                backgroundColor: "#5EEAD4",
                marginLeft: "4px",
              }}
            />
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Next-Gen Telehealth &amp; Verified Specialist Care
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#CCFBF1",
              lineHeight: 1.4,
            }}
          >
            Book BMDC-verified doctors, inspect live slots, get 24/7 AI health triage, and receive digital prescriptions seamlessly.
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "16px" }}>
            {["BMDC Verified Doctors", "24/7 AI Health Triage", "SSLCommerz Secured"].map((label) => (
              <div
                key={label}
                style={{
                  padding: "10px 20px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(255, 255, 255, 0.14)",
                  border: "1px solid rgba(255, 255, 255, 0.28)",
                  fontSize: "19px",
                  fontWeight: 600,
                  color: "#F0FDFA",
                }}
              >
                {label}
              </div>
            ))}
          </div>
          <div style={{ fontSize: "20px", fontWeight: 600, color: "#99F6E4" }}>
            auracare-client.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
