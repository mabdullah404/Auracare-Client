import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0D9488" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1120" },
  ],
};

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
      process.env.BETTER_AUTH_URL ||
      "https://auracare-client.vercel.app"
  ),
  title: "AuraCare — Next-Gen Telehealth & Specialist Care Booking Platform",
  description:
    "Discover BMDC-verified medical specialists, inspect live consultation slots, get AI-guided health triage, and book online or in-person appointments seamlessly.",
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    siteName: "AuraCare",
    url: "https://auracare-client.vercel.app",
    title: "AuraCare — Next-Gen Telehealth & Specialist Care Booking Platform",
    description:
      "Discover BMDC-verified medical specialists, inspect live consultation slots, get AI-guided health triage, and book online or in-person appointments seamlessly.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "AuraCare — Next-Gen Telehealth & Specialist Care Booking Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AuraCare — Next-Gen Telehealth & Specialist Care Booking Platform",
    description:
      "Book BMDC-verified medical specialists, inspect live slots, and get 24/7 AI health triage.",
    images: ["/opengraph-image"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "AuraCare",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white dark:bg-[#0B1120] text-slate-900 dark:text-slate-50 antialiased pb-24 md:pb-0">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
          <MobileBottomNav />
          <Toaster
            position="top-right"
            richColors
            closeButton
            toastOptions={{
              className: "font-sans",
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
