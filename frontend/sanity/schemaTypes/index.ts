import { type SchemaTypeDefinition } from "sanity";
import products from "@/sanity/product";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [products],
};
