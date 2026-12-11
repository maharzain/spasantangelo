import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Figtree, Fraunces } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { MobileCta } from "@/components/mobile-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { images } from "@/lib/images";
import { businessSchema, eventSchemas, faqSchema, personSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces",
  display: "swap",
});
const sans = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

// On Vercel, share previews must point at the deployment: the client's own domain doesn't serve them yet.
const deployUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = "Day Spa in Felton, CA near Santa Cruz | Spa Santangelo";

export const metadata: Metadata = {
  metadataBase: new URL(deployUrl ? `https://${deployUrl}` : site.url),
  title,
  description: site.description,
  applicationName: site.name,
  keywords: [
    "day spa Felton CA",
    "day spa Santa Cruz",
    "best day spa Santa Cruz",
    "massage Felton",
    "bodywork Santa Cruz Mountains",
    "sound bath Santa Cruz",
    "infrared sauna Santa Cruz",
    "salt therapy Felton",
    "red light therapy Santa Cruz",
    "Reiki Felton",
    "chakra balancing Santa Cruz",
    "Bio-Well scan",
    "spa party Santa Cruz",
    "aloe body wrap Santa Cruz",
    "Scotts Valley spa",
    "Melissa Santangelo",
  ],
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fbf5f1",
  width: "device-width",
  initialScale: 1,
};

const introScript = `try{if(sessionStorage.getItem('ss-intro')){document.documentElement.classList.add('intro-seen')}else{sessionStorage.setItem('ss-intro','1')}}catch(e){}if(matchMedia('(prefers-reduced-motion: no-preference)').matches){document.documentElement.classList.add('motion')}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh">
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <div className="intro" aria-hidden="true">
          <Image src={images.logo} alt="" className="intro-badge" sizes="170px" priority />
          <span className="intro-line" />
        </div>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-cream focus:px-5 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileCta />
        <JsonLd data={[businessSchema(), personSchema(), websiteSchema(), faqSchema(), ...eventSchemas()]} />
      </body>
    </html>
  );
}
