import React from "react";
import Image from "next/image";
import { StaticImageData } from "next/image";

interface types {
  title: string;
  price: number;
  maincategory: string;
  imageurl?: StaticImageData | any;
}

export default function ProductCard({
  title,
  price,
  maincategory,
  imageurl,
}: types) {
  return (
    <>
      <div className="pb-12 pt-4 font-sans max-w-[350px]  ">
        <Image
          src={imageurl}
          alt={title}
          width={250}
          height={270}
          className="object-cover"
        />
        <h6
          className=" text-white bg-primary text-center px-0.5 py-1 rounded-2xl
        max-w-45  font-san text-[14px] "
        >
          {maincategory}
        </h6>
        <h5 className="py-1 font-semibold text-xl">{title}</h5>

        <p className="text-[14px]">Total Price</p>
        <h3 className="py-1 text-primary font-semibold text-xl">{` PKR ${price}`}</h3>
      </div>
    </>
  );
}
