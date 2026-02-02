import React from "react";
import fetchData from "@/sanity/fetchdata/fetchdata";

import ProductCard from "@/components/shared/ProductCard";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";
import Wrapper from "@/components/ui/Container";

export default async function page() {
  const Data = await fetchData();

  console.log(Data);
  return (
    <>
      {
        <Wrapper>
          <div className="grid grid-cols-[repeat(1,auto)] md:grid-cols-[repeat(2,auto)] lg:grid-cols-[repeat(4,auto)]">
            {Data.map((products: any, index: number) => (
              <div key={products._id}>
                <Link href={`/products/${products.slug.current}`}>
                  <ProductCard
                    title={products.title}
                    price={products.price}
                    maincategory={products.maincategory}
                    imageurl={urlFor(products.image).url()}
                  />
                </Link>
              </div>
            ))}
          </div>
        </Wrapper>
      }
    </>
  );
}
