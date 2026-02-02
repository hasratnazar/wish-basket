// frontend/lib/sanity.queries.ts
import { groq } from 'next-sanity';

export const productQuery = groq`
  *[_type == "product"] {
    _id,
    name,
    "slug": slug.current,
    description,
    images[] {
      asset->{
        url
      }
    },
    price,
    // Add any other fields you need for the product card
  }
`;
