# Sain Store

Sain Store is a responsive e-commerce demo built with Next.js, React, TypeScript, and Tailwind CSS. Shoppers can browse products, manage a cart that survives a refresh, and place a demo order with prices in AED.

## Try the shopping flow

Open **Products**, select **Ceramic Mug**, and add it to the cart. In **Cart**, increase the quantity to two. The total should be **AED 70**. Refresh the page to see that the quantity is saved, then proceed to checkout. Placing a demo order displays the confirmed total and empties the cart.

## How it works

- **Product pages:** The Next.js App Router uses `app/products/[id]/page.tsx` to display each product from a shared TypeScript catalog.
- **Cart storage:** The browser saves a quantity for each product ID in Local Storage. Product names, photos, and prices come from the catalog and local image files.
- **Consistent totals:** Cart and Checkout both use `calculateCartTotal()` from `app/cart/cart-data.ts`. Each product’s unit price is multiplied by its quantity, then the line totals are added together.
- **Checkout:** The form validates delivery details and shows a confirmation for the demo order. The confirmation lasts for the current visit.

## Run locally

With Node.js and npm installed, open a terminal in the project folder and run:

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser.

## Quality checks

```sh
npm run lint
npm run build
```

After a successful build, start the production preview on port 3001:

```sh
npm run start -- --port 3001
```

Open `http://localhost:3001`. The product grid was tested at 375 px and 1280 px, and the demo checkout was tested at 375 px using Chrome’s device preview.

On Windows PowerShell, you can use `npm.cmd` wherever these commands use `npm`.