import type { Metadata } from "next";

export const siteUrl = "https://vinm.me";
export const siteName = "Vinayak Maheshwari — CalC";
export const siteAuthor = "Vinayak Maheshwari";
export const siteHandle = "CalC";
export const siteTwitter = "@not_calc";
export const siteDescription =
  "Software engineer & engineering student. Building storage engines, PaaS platforms, and developer tools. Who am I without my silliness? A CalC.";

export const siteKeywords = [
  "Vinayak Maheshwari",
  "CalC",
  "vinm",
  "07calc",
  "software engineer",
  "systems programming",
  "rust",
  "linux",
  "open source",
];

export const siteSocialLinks = [
  "https://github.com/07calc",
  "https://x.com/not_calc",
  "https://linkedin.com/in/maheshwarivinayak",
  "https://crates.io/users/07Calc",
];

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl).toString();
}

type ArticleMeta = {
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  authors?: string[];
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  /** Overrides the social title when the document title is too long or needs a different shape. */
  socialTitle?: string;
  /** Use when the title is already complete (e.g. the homepage). */
  absoluteTitle?: boolean;
  article?: ArticleMeta;
  keywords?: string[];
};

/**
 * Builds complete page metadata. Next merges metadata objects shallowly, so
 * each page must include its own canonical, Open Graph and Twitter fields.
 * Social images are added by the route's `opengraph-image` file convention.
 */
export function pageMetadata({
  title,
  description,
  path,
  socialTitle,
  absoluteTitle = false,
  article,
  keywords,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const documentTitle = absoluteTitle ? title : `${title} — ${siteHandle}`;
  const shareTitle = socialTitle ?? documentTitle;

  const openGraph: NonNullable<Metadata["openGraph"]> = article
    ? {
        type: "article",
        title: shareTitle,
        description,
        url,
        siteName,
        locale: "en_US",
        publishedTime: article.publishedTime,
        modifiedTime: article.modifiedTime,
        authors: article.authors ?? [absoluteUrl("/")],
        section: article.section,
        tags: article.tags,
      }
    : {
        type: "website",
        title: shareTitle,
        description,
        url,
        siteName,
        locale: "en_US",
      };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: path,
      types: { "application/rss+xml": absoluteUrl("/feed.xml") },
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      creator: siteTwitter,
      title: shareTitle,
      description,
    },
  };
}
