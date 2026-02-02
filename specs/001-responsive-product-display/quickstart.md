# Quickstart Guide: Wish Basket Frontend Development

## Overview

This guide provides a quick overview to get started with the Wish Basket frontend development, focusing on the newly introduced skeleton components.

## Prerequisites

*   Node.js (LTS version)
*   npm or Yarn
*   Access to the Wish Basket Sanity.io project (for data fetching)

## Getting Started

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd wish-basket/frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    # OR
    yarn install
    ```
3.  **Start the development server:**
    ```bash
    npm run dev
    # OR
    yarn dev
    ```
    The application should now be running on `http://localhost:3000`.

## Working with Skeleton Components

The following skeleton components have been created: `Gallery`, `Info`, `ImpactCard`, and `StickyFooter`.

*   **Location:** `/frontend/components/` (or more specific subdirectories like `ui`, `shared`, `features` as per development standards).
*   **Initial Structure:** Each component is an empty functional component, providing a basic placeholder `div`.

## Next Steps

*   **Styling:** Refer to the provided prototype (`https://931149-50dbe80426f142058135e3258fe78e6d-latest-dev.dev.atoms.dev/`) and the Pixel-Perfect Design Rules in the project's Constitution (`.specify/memory/constitution.md`) to apply specific CSS, padding, and layout details to each component.
*   **Data Integration:** Integrate the components with the Sanity.io data model using the existing schemas and types defined in `/frontend/sanity`.
*   **Testing:** Implement unit and integration tests for each component.
