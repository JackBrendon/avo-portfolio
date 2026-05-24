import type { PortableTextBlock } from "@portabletext/react";

export type SanityImageRef = {
  asset?: { _ref?: string; _id?: string };
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
  _type?: string;
} | null | undefined;

export type SiteSettings = {
  siteTitle?: string;
  siteDescription?: string;
  name?: string;
  tagline?: string;
  heroIntro?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
};

export type About = {
  heading?: string;
  bio?: PortableTextBlock[];
  highlights?: { label?: string; value?: string }[];
  skills?: string[];
};

export type Experience = {
  _id: string;
  role?: string;
  project?: string;
  projectLink?: string;
  logo?: SanityImageRef;
  period?: string;
  status?: "active" | "past";
  description?: string;
};

export type Project = {
  _id: string;
  name?: string;
  tagline?: string;
  description?: string;
  logo?: SanityImageRef;
  cover?: SanityImageRef;
  link?: string;
  category?: string;
  tags?: string[];
  status?: "active" | "past";
  featured?: boolean;
};

export type GalleryItem = {
  _id: string;
  title?: string;
  image?: SanityImageRef;
  kind?: "post" | "article" | "video" | "design" | "event" | "other";
  link?: string;
  date?: string;
};

export type Social = {
  _id: string;
  platform?:
    | "x"
    | "telegram"
    | "discord"
    | "medium"
    | "email"
    | "github"
    | "linkedin"
    | "youtube"
    | "website"
    | "other";
  label?: string;
  url?: string;
};
