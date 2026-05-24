import { defineQuery } from "next-sanity";

export const siteSettingsQuery = defineQuery(`
  *[_type == "siteSettings"][0]{
    siteTitle,
    siteDescription,
    name,
    tagline,
    heroIntro,
    primaryCtaLabel,
    primaryCtaHref,
    secondaryCtaLabel,
    secondaryCtaHref
  }
`);

export const aboutQuery = defineQuery(`
  *[_type == "about"][0]{
    heading,
    bio,
    highlights,
    skills
  }
`);

export const experienceQuery = defineQuery(`
  *[_type == "experience"] | order(order asc, _createdAt desc){
    _id,
    role,
    project,
    projectLink,
    logo,
    period,
    status,
    description
  }
`);

export const projectsQuery = defineQuery(`
  *[_type == "project"] | order(featured desc, order asc, _createdAt desc){
    _id,
    name,
    tagline,
    description,
    logo,
    cover,
    link,
    category,
    tags,
    status,
    featured
  }
`);

export const galleryQuery = defineQuery(`
  *[_type == "galleryItem"] | order(order asc, date desc, _createdAt desc){
    _id,
    title,
    image,
    kind,
    link,
    date
  }
`);

export const socialsQuery = defineQuery(`
  *[_type == "social"] | order(order asc, _createdAt asc){
    _id,
    platform,
    label,
    url
  }
`);
