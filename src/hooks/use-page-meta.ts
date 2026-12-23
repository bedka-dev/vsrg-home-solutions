import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.victoryspringsrg.com";

interface PageMeta {
  title: string;
  description: string;
  /** Set on pages that search engines should not list, such as the 404 page. */
  noindex?: boolean;
}

const setTag = (selector: string, create: () => HTMLElement, attr: string, value: string) => {
  let tag = document.head.querySelector<HTMLElement>(selector);
  if (!tag) {
    tag = create();
    document.head.appendChild(tag);
  }
  tag.setAttribute(attr, value);
};

const setMeta = (key: "name" | "property", id: string, content: string) =>
  setTag(
    `meta[${key}="${id}"]`,
    () => {
      const meta = document.createElement("meta");
      meta.setAttribute(key, id);
      return meta;
    },
    "content",
    content
  );

/** Gives each route its own title, description, canonical URL and share tags. */
export function usePageMeta({ title, description, noindex = false }: PageMeta) {
  const { pathname } = useLocation();

  useEffect(() => {
    const url = SITE_URL + pathname;

    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("name", "robots", noindex ? "noindex" : "index, follow");
    setTag(
      'link[rel="canonical"]',
      () => {
        const link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        return link;
      },
      "href",
      url
    );
  }, [title, description, noindex, pathname]);
}
