# Data Model for Wish Basket Frontend Components

## Overview

The Wish Basket frontend components will primarily consume data from the existing Sanity.io CMS, whose schemas and types are already defined within the `/frontend/sanity` directory. This section outlines how the planned skeleton components will interact with these existing data structures.

## Existing Sanity Schemas and Types

The following existing Sanity schemas and types (located in `/frontend/sanity`) are relevant for these components:

*   **`product.ts`:** Defines the structure for product data, including fields like name, description, images, price, and other relevant details.
*   **`schemaTypes/index.ts`:** Aggregates all defined schemas.
*   **`types/product.ts`:** Defines TypeScript interfaces for the product data, ensuring type safety.

## Component-to-Data Mapping (High-Level)

### 1. Gallery Component

*   **Data Source:** Will likely consume an array of image URLs or image asset references from the `product` schema to display product images.
*   **Relevant Sanity Fields:** `product.images[]` (assuming an array of image assets).

### 2. Info Component

*   **Data Source:** Will consume a single `product` object from Sanity.
*   **Relevant Sanity Fields:** `product.name`, `product.description`, `product.price`, `product.currency`, and any other descriptive fields.

### 3. ImpactCard Component

*   **Data Source:** May consume specific fields from the `product` schema related to impact, or potentially a separate "impact" document type if defined in Sanity. For the initial skeleton, it will assume props are passed.
*   **Relevant Sanity Fields:** (To be determined based on specific impact data in `product` schema or other schemas).

### 4. StickyFooter Component

*   **Data Source:** Unlikely to directly consume complex Sanity data, but might retrieve static content or navigation links from global settings in Sanity if such schemas exist. For the initial skeleton, it will be a static component.
*   **Relevant Sanity Fields:** (Likely none for basic skeleton, potentially global settings later).

## Conclusion

The existing Sanity data model provides a strong foundation. The new components will be designed to integrate seamlessly with these types, ensuring robust data flow from the CMS to the frontend.
