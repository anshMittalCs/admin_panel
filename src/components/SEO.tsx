import { useEffect } from "react";

type SEOProps = {
  title: string;
  description?: string;
  canonical?: string;
};

export default function SEO({ title, description, canonical }: SEOProps) {
  useEffect(() => {
    document.title = title;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }

    const linkRel = document.querySelector('link[rel="canonical"]') || document.createElement("link");
    linkRel.setAttribute("rel", "canonical");
    linkRel.setAttribute("href", canonical || window.location.href);
    if (!linkRel.parentNode) document.head.appendChild(linkRel);
  }, [title, description, canonical]);

  return null;
}
