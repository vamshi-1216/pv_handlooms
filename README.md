# Bhargava Handlooms

Frontend presentation built with React, Vite and Tailwind CSS v4 using the Vite plugin. Use a current Node.js LTS release and npm.

## Start manually

From C:\pv_handlooms run `npm run dev` and open the local address printed by Vite. For a fresh copy run `npm ci` first. Google Fonts needs internet access. Local image assets are included. No API keys or backend required.

## Presenting the demo

- Explore the campaign slides, weave cards and collections. Search for Green or Banarasi. Filter links can be shared.
- Quick View supports quantities and wishlist actions. Open a saree to see the gallery and sample delivery estimate.
- Use BH10 in the bag for 10% off. Checkout accepts fictional contact information, a ten-digit Indian mobile beginning with 6–9 and a six-digit PIN. Payment choices do not take credentials.
- Order confirmation links to tracking. My Orders keeps demonstration purchases on this browser. Status advances with elapsed days.
- Sign in by email or mobile with code 123456. Registration and sign-in only simulate access. The login inputs are discarded. Profile edits, addresses, recent searches, viewed products, orders, wishlist, sign-in state and bag share one localStorage key, bhargava-demo-v1. Sign-out leaves this shared data intact. Clear the site’s storage between presentations or after changing product IDs.
- Use fictional details only. There are no real messages, subscriptions, purchases, delivery lookups, authentication, or payments.

## Customisation

- Edit src/config/site.js for the name, compact logo path, announcements, assurances, contact placeholders, social links, policies and images. Set the social values to approved URLs. The WhatsApp number is reserved in brand.whatsapp. The enquiry handler in src/components/UI.jsx intentionally displays a demo notification.
- Replace public/bhargava.svg and the favicon reference in index.html. The header and footer combine the compact mark with live Cinzel lettering in src/components/Layout.jsx. Standalone wordmark and light SVG variants are included.
- See IMAGE-MANIFEST.md. Keep hero subjects on the right with text space on the left. Replace banners in public/images/banners or update the banners array. For individual 4:5 portraits use objects like `{src:'/images/products/BH-1001.webp'}` in portraits without a cell property. Replace the detail crop in src/data/catalog.js with a second object containing the alternate image URL. Update descriptions and alt text alongside replacements. Dedicated category, lifestyle and collection paths can be passed as image values in Home.jsx and the collections data.
- Edit src/data/catalog.js for product names, shades, prices in rupees, fabric, occasion, stock, SKU, offers, specifications and collection membership. IDs are zero-based array positions. Keep identifiers stable. Replace the sample original price calculation with approved prices. Discount percentages derive from both prices.
- Adjust coupon and shipping amounts in src/store/shop.js and corresponding copy in Orders.jsx, Info.jsx and site.js. Confirm terms, availability, care, testimonials, contacts, delivery estimates and payment labels with the business.
- Brand tokens and layout rules live in src/styles. Routes live in src/App.jsx. A future static host must route client paths to index.html.

No runtime or build checks were performed.
