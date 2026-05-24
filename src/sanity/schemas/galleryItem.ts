import { defineField, defineType } from "sanity";

export const galleryItem = defineType({
  name: "galleryItem",
  type: "document",
  title: "Gallery item",
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title",
    }),
    defineField({
      name: "image",
      type: "image",
      title: "Image",
      options: { hotspot: true },
    }),
    defineField({
      name: "kind",
      type: "string",
      title: "Type",
      options: {
        list: [
          { title: "Tweet / Post", value: "post" },
          { title: "Article", value: "article" },
          { title: "Video", value: "video" },
          { title: "Design", value: "design" },
          { title: "Event", value: "event" },
          { title: "Other", value: "other" },
        ],
      },
      initialValue: "post",
    }),
    defineField({
      name: "link",
      type: "url",
      title: "Source link",
    }),
    defineField({
      name: "date",
      type: "date",
      title: "Date",
    }),
    defineField({
      name: "order",
      type: "number",
      title: "Sort order (lower shows first)",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "kind", media: "image" },
  },
});
