import { ImageAsset } from "@sanity/types";

export default interface Products {
  _id: string;
  title: string;
  description: string;

  price: number;
  maincategory: string;
  image?: ImageAsset;

  slug?: { current: string };
  _key?: string;
}
