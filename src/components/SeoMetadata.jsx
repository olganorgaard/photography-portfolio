import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const siteUrl = "https://photography-portfolio3.netlify.app";
const defaultDescription =
  "Honest and artful wedding, couple, family, and portrait photography in Vancouver, Fraser Valley, and surrounding areas.";

const pageMetadata = {
  "/": {
    title: "Olga Kozlova Photography | Wedding, Couple & Family Photographer",
    description: defaultDescription,
  },
  "/portfolio": {
    title: "Photography Portfolio | Olga Kozlova Photography",
    description:
      "Explore honest wedding, couple, family, and portrait photography by Olga Kozlova in Vancouver and Fraser Valley.",
  },
  "/prices": {
    title: "Photography Prices | Olga Kozlova Photography",
    description:
      "View portrait, family, and wedding photography collections from Olga Kozlova Photography in Vancouver and Fraser Valley.",
  },
  "/contact": {
    title: "Contact | Olga Kozlova Photography",
    description:
      "Contact Olga Kozlova Photography about wedding, couple, family, or portrait photography in Vancouver and Fraser Valley.",
  },
};

function updateMeta(selector, attribute, value) {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

export function SeoMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = pageMetadata[pathname] ?? pageMetadata["/"];
    const canonicalUrl = pageMetadata[pathname] ? `${siteUrl}${pathname === "/" ? "/" : pathname}` : `${siteUrl}/`;

    document.title = metadata.title;
    updateMeta('meta[name="description"]', "content", metadata.description);
    updateMeta('link[rel="canonical"]', "href", canonicalUrl);
    updateMeta('meta[property="og:title"]', "content", metadata.title);
    updateMeta('meta[property="og:description"]', "content", metadata.description);
    updateMeta('meta[property="og:url"]', "content", canonicalUrl);
    updateMeta('meta[name="twitter:title"]', "content", metadata.title);
    updateMeta('meta[name="twitter:description"]', "content", metadata.description);
  }, [pathname]);

  return null;
}
