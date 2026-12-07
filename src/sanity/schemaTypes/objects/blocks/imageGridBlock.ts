import { defineArrayMember, defineField, defineType } from "sanity";

export const imageGridBlock = defineType({
  name: "imageGrid",
  title: "Image grid",
  type: "object",
  fields: [
    defineField({ name: "heading", type: "string" }),
    defineField({
      name: "columns",
      title: "Columns",
      type: "number",
      options: { list: [1, 2, 3], layout: "radio", direction: "horizontal" },
      initialValue: 2,
      description:
        "How many columns on desktop (e.g. 2 = a 2-wide grid, so 2 items make a 1x2 row, 4 make 2x2). Collapses to fewer columns automatically on narrow screens.",
    }),
    defineField({
      name: "items",
      title: "Grid items",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "gridImage",
          fields: [
            defineField({
              name: "image",
              type: "image",
              options: { hotspot: true },
              description: "Optional — a gradient placeholder renders until a real screen is uploaded.",
            }),
            defineField({ name: "caption", type: "string" }),
            defineField({
              name: "span",
              title: "Column span",
              type: "number",
              options: { list: [1, 2] },
              initialValue: 1,
              description: "2 makes this cell twice as wide, for an asymmetric bento-style grid.",
            }),
          ],
          preview: { select: { title: "caption", media: "image" } },
        }),
      ],
      validation: (r) => r.min(1),
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title || "Image grid" }),
  },
});
