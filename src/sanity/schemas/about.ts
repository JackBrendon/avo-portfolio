import { defineField, defineType } from "sanity";

export const about = defineType({
  name: "about",
  type: "document",
  title: "About / Bio",
  fields: [
    defineField({
      name: "heading",
      type: "string",
      title: "Section heading",
      initialValue: "About me",
    }),
    defineField({
      name: "bio",
      type: "array",
      title: "Bio (rich text)",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "highlights",
      type: "array",
      title: "Quick facts / highlights",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", title: "Label" }),
            defineField({ name: "value", type: "string", title: "Value" }),
          ],
          preview: {
            select: { title: "label", subtitle: "value" },
          },
        },
      ],
    }),
    defineField({
      name: "skills",
      type: "array",
      title: "Skills / tags",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
  ],
  preview: { prepare: () => ({ title: "About" }) },
});
