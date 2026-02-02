// schemas/products.ts
import { defineField, defineType } from "sanity";
export default defineType({
  name: "products",
  title: "Products",
  type: "document",
  fields: [
    defineField({
      name: "image",
      type: "image",
      title: "Image",
    }),

    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),

    defineField({
      name: "slug",
      type: "slug",
      title: "Slug",
      options: {
        source: "title",
        maxLength: 200,
        slugify: (input: any) =>
          input
            .toLowerCase() // lowercase
            .replace(/\s+/g, "-") //regex
            .slice(0, 200),
      },
    }),

    defineField({
      name: "description",
      type: "string",
      title: "Description",
    }),

    defineField({
      name: "price",
      type: "number",
      title: "Price",
      validation: (Rule) => Rule.required().min(0),
    }),

    defineField({
      name: "maincategory",
      type: "string",
      title: "Main Category",
      options: {
        list: [
          { title: "Education", value: "education" },
          { title: "Joy & Play", value: "Joy-and-play" },
          { title: "School Kit", value: "schoolkit" },
          { title: "Clothes", value: "clothes" },
          { title: "Apparel Accessories", value: "apparel-accessories" },
        ],
      },
    }),
  ],
});
