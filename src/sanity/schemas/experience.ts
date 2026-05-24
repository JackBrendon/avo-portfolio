import { defineField, defineType } from "sanity";

export const experience = defineType({
  name: "experience",
  type: "document",
  title: "Experience",
  fields: [
    defineField({
      name: "role",
      type: "string",
      title: "Role",
      description: "e.g. Ambassador, Community Manager, Content Creator",
    }),
    defineField({
      name: "project",
      type: "string",
      title: "Project / company name",
    }),
    defineField({
      name: "projectLink",
      type: "url",
      title: "Project website",
    }),
    defineField({
      name: "logo",
      type: "image",
      title: "Project logo",
      options: { hotspot: true },
    }),
    defineField({
      name: "period",
      type: "string",
      title: "Period",
      description: "e.g. Jan 2024 — Present",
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
      name: "description",
      type: "text",
      rows: 3,
      title: "Short description",
    }),
    defineField({
      name: "order",
      type: "number",
      title: "Sort order (lower shows first)",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "project", subtitle: "role", media: "logo" },
  },
});
