import { cache } from "react";
import { client } from "../lib/client";
import Product from "@/sanity/types/product";

export default async function fetchProducts(): Promise<Product[]> {
  const query = `*[_type == "products"] {
    _id,
    image,
    title,
    slug,
    description,
    price,
    maincategory
  }`;

  const data = await client.fetch<Product[]>(
    query,
    {},
    {
      cache: "no-store",
      next: { revalidate: 1000 },
    },
  );

  return data;
}
