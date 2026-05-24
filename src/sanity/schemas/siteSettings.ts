import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  type: "document",
  title: "Site Settings",
  fields: [
    defineField({
      name: "siteTitle",
      type: "string",
      title: "Site title",
      description: "Shown in the browser tab",
    }),
    defineField({
      name: "siteDescription",
      type: "text",
      rows: 3,
      title: "Site description",
      description: "Used for SEO and link previews",
    }),
    defineField({
      name: "name",
      type: "string",
      title: "Your name / alias",
    }),
    defineField({
      name: "tagline",
      type: "string",
      title: "Tagline (one line under your name)",
    }),
    defineField({
      name: "heroIntro",
      type: "text",
      rows: 4,
      title: "Hero intro (paragraph below tagline)",
    }),
    defineField({
      name: "primaryCtaLabel",
      type: "string",
      title: "Primary CTA button label",
      initialValue: "Get in touch",
    }),
    defineField({
      name: "primaryCtaHref",
      type: "string",
      title: "Primary CTA button link",
      initialValue: "#contacts",
    }),
    defineField({
      name: "secondaryCtaLabel",
      type: "string",
      title: "Secondary CTA button label",
      initialValue: "See my projects",
    }),
    defineField({
      name: "secondaryCtaHref",
      type: "string",
      title: "Secondary CTA button link",
      initialValue: "#projects",
    }),
  ],
  preview: {
    select: { title: "siteTitle" },
    prepare: ({ title }) => ({ title: title || "Site Settings" }),
  },
});
