import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: { default: "Olga Kozlova Photography", template: "%s · Olga Kozlova Photography" },
    description: "Warm, honest photography for weddings, couples, families, and portraits in Vancouver and the Fraser Valley.",
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      title: "Olga Kozlova Photography",
      description: "Stories, held in light.",
      type: "website",
      images: [{ url: "/og.png", width: 1732, height: 909, alt: "Olga Kozlova Photography — Stories, held in light." }],
    },
    twitter: { card: "summary_large_image", title: "Olga Kozlova Photography", description: "Stories, held in light.", images: ["/og.png"] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
