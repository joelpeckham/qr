import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { personProfile, personRef, relatedApps } from "@/lib/product-graph";

export const metadata: Metadata = {
  title: "No Bullshit QR Code Generator",
  description:
    "Generate a QR code from any URL in seconds. Optional URL shortening. Download SVG or PNG with custom sizing.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "No Bullshit QR Code Generator",
    description:
      "Generate a QR code from any URL in seconds. Optional URL shortening. Download SVG or PNG with custom sizing.",
    url: "/",
  },
  twitter: {
    title: "No Bullshit QR Code Generator",
    description:
      "Generate a QR code from any URL in seconds. Optional URL shortening. Download SVG or PNG with custom sizing.",
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      personProfile(),
      {
        "@type": "WebApplication",
        "@id": "https://qr.jpeckham.com/#app",
        name: "No Bullshit QR",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        url: "https://qr.jpeckham.com/",
        description:
          "Generate a QR code from any URL in seconds. Optional URL shortening. Download SVG or PNG with custom sizing.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        author: personRef(),
        creator: personRef(),
        sameAs: [
          "https://jpeckham.com/projects/no-bullshit-qr/",
          "https://github.com/joelpeckham/qr",
        ],
        isRelatedTo: relatedApps("qr"),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
