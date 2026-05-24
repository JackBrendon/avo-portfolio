import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  type: "document",
  title: "Project",
  fields: [
    defineField({
      name: "name",
      type: "string",
      title: "Project name",
    }),
    defineField({
      name: "tagline",
      type: "string",
      title: "Tagline / short description",
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 4,
      title: "Full description",
    }),
    defineField({
      name: "logo",
      type: "image",
      title: "Logo",
      options: { hotspot: true },
    }),
    defineField({
      name: "cover",
      type: "image",
      title: "Cover image (optional)",
      options: { hotspot: true },
    }),
    defineField({
      name: "link",
      type: "url",
      title: "Website / link",
    }),
    defineField({
      name: "category",
      type: "string",
      title: "Category",
      description: "e.g. L1, DeFi, NFT, Gaming, Infra",
    }),
    defineField({
      name: "tags",
      type: "array",
      title: "Tags",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "status",
      type: "string",
      title: "Status",
      options: {
        list: [
          { title: "Active", value: "active" },
          { title: "Past", value: "past" },
        ],
        layout: "radio",
      },
      initialValue: "active",
    }),
    defineField({
      name: "featured",
      type: "boolean",
      title: "Featured?",
      description: "Featured projects appear first in the grid",
      initialValue: false,
    }),
    defineField({
      name: "order",
      type: "number",
      title: "Sort order",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "category", media: "logo" },
  },
});
