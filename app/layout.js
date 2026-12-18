import "@fontsource-variable/syne";
import "@fontsource-variable/manrope";
import "./globals.css";
import { SITE } from "@/lib/constants";
import Providers from "@/components/layout/Providers";
import SiteShell from "@/components/layout/SiteShell";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Amos Media Traits | Creative Social Media & Digital Marketing Agency", template: "%s | Amos Media Traits" },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ["social media management", "content creation", "digital branding", "influencer marketing", "podcast production", "Mumbai", "digital marketing agency"],
  openGraph: { type: "website", siteName: SITE.name, title: "Amos Media Traits | We Don't Just Create Content. We Create Impact.", description: SITE.description, url: "/", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Amos Media Traits" }] },
  twitter: { card: "summary_large_image", title: "Amos Media Traits", description: SITE.description, images: ["/og.png"] },
  alternates: { canonical: "/" },
};
export const viewport = { themeColor: "#050505", width: "device-width", initialScale: 1, viewportFit: "cover" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phoneTel,
  logo: `${SITE.url}/logo/amos-original.jpg`,
  sameAs: [SITE.instagram],
  serviceType: ["Social media management", "Content creation", "Digital branding", "Influencer marketing", "Podcast production"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <noscript><style>{`.intro{display:none!important}[data-k]{visibility:visible!important}`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
