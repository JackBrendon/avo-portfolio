import { sanityFetch } from "@/sanity/lib/fetch";
import {
  aboutQuery,
  experienceQuery,
  galleryQuery,
  projectsQuery,
  siteSettingsQuery,
  socialsQuery,
} from "@/sanity/queries";

import {
  fallbackAbout,
  fallbackExperience,
  fallbackGallery,
  fallbackProjects,
  fallbackSiteSettings,
  fallbackSocials,
} from "./fallback";
import type {
  About,
  Experience,
  GalleryItem,
  Project,
  SiteSettings,
  Social,
} from "./types";

export async function getSiteSettings(): Promise<SiteSettings> {
  const data = await sanityFetch<SiteSettings>({ query: siteSettingsQuery });
  return { ...fallbackSiteSettings, ...(data || {}) };
}

export async function getAbout(): Promise<About> {
  const data = await sanityFetch<About>({ query: aboutQuery });
  if (!data) return fallbackAbout;
  return {
    heading: data.heading || fallbackAbout.heading,
    bio: data.bio && data.bio.length ? data.bio : fallbackAbout.bio,
    highlights:
      data.highlights && data.highlights.length
        ? data.highlights
        : fallbackAbout.highlights,
    skills: data.skills && data.skills.length ? data.skills : fallbackAbout.skills,
  };
}

export async function getExperience(): Promise<Experience[]> {
  const data = await sanityFetch<Experience[]>({ query: experienceQuery });
  if (!data || data.length === 0) return fallbackExperience;
  return data;
}

export async function getProjects(): Promise<Project[]> {
  const data = await sanityFetch<Project[]>({ query: projectsQuery });
  if (!data || data.length === 0) return fallbackProjects;
  return data;
}

export async function getGallery(): Promise<GalleryItem[]> {
  const data = await sanityFetch<GalleryItem[]>({ query: galleryQuery });
  if (!data || data.length === 0) return fallbackGallery;
  return data;
}

export async function getSocials(): Promise<Social[]> {
  const data = await sanityFetch<Social[]>({ query: socialsQuery });
  if (!data || data.length === 0) return fallbackSocials;
  return data;
}
