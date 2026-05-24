import { defineField, defineType } from "sanity";

export const social = defineType({
  name: "social",
  type: "document",
  title: "Social link",
  fields: [
    defineField({
      name: "platform",
      type: "string",
      title: "Platform",
      options: {
        list: [
          { title: "X / Twitter", value: "x" },
          { title: "Telegram", value: "telegram" },
          { title: "Discord", value: "discord" },
          { title: "Medium", value: "medium" },
          { title: "Email", value: "email" },
          { title: "GitHub", value: "github" },
          { title: "LinkedIn", value: "linkedin" },
          { title: "YouTube", value: "youtube" },
          { title: "Website", value: "website" },
          { title: "Other", value: "other" },
        ],
      },
    }),
    defineField({
      name: "label",
      type: "string",
      title: "Label (e.g. @username)",
    }),
    defineField({
      name: "url",
      type: "string",
      title: "URL or address (mailto: for email)",
    }),
    defineField({
      name: "order",
      type: "number",
      title: "Sort order",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "platform", subtitle: "label" },
  },
});
