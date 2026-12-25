# OnePOS Website

Company website for **OnePOS**, a software and technology brand with a portfolio of products. Laundry POS is one product under OnePOS, not the identity of the site.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | CSS Modules / global CSS |
| Design system | CSS variables |
| Typography | Inter (via `next/font`) |
| Icons | Lucide React |
| Forms and validation | React Hook Form, Zod |
| Rendering | Static Site Generation (SSG) |
| Hosting | Vercel |
| Database | Not required initially |

## Getting started

Requires Node.js 20.9 or later and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript types |

## Project structure

```text
public/            Logo, favicon and images
src/
  app/             Routes, root layout and global styles
  components/      common, layout, sections and products components
  data/            Products, navigation and company content
  features/        Self-contained features, such as the contact form
  styles/          Design tokens (tokens.css)
  types/           Shared TypeScript types
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/laundry-pos` | Laundry POS |
| `/pricing` | Pricing (placeholder) |
| `/hardware` | Hardware |
| `/about` | About Us |
| `/contact` | Contact Us |

## Adding a product

1. Add the product to `src/data/products.ts` and include it in the `products` list. It then appears in the header menu and footer.
2. Create its page at the matching path, for example `src/app/salon-pos/page.tsx` for `/salon-pos`.

## Design system

Tokens live in `src/styles/tokens.css` and follow *OnePOS Brand Colour Palette V1*. Use the variables instead of hard-coded values.

| Colour | Hex | Use |
| --- | --- | --- |
| Midnight Navy | `#0B2942` | Hero, headings, footer |
| Ocean Teal | `#087E99` | Primary buttons and links |
| Aqua | `#20B6B0` | Highlights on navy (too low contrast for text on white) |

## Customer reviews

Add genuine reviews to `src/data/testimonials.ts`. While that list is empty, `npm run dev` shows marked placeholders and the live site hides the section.

## Brochure

`public/downloads/onepos-company-overview.pdf` is printed from `brochure/brochure.html` (A4, no margins, background graphics on). After changing it, also update the page previews in `public/images/common/brochure`.

The WhatsApp share link uses `NEXT_PUBLIC_SITE_URL`, so set it to the live address in production.

## Status

Initial setup. Still to do:

- Replace the placeholder `public/logo.svg` and `public/favicon.ico` with approved artwork
- Have the draft policies in `src/data/policies.ts` reviewed, and update them if the site starts collecting data
- Add the social media addresses in `src/data/social.ts`. The live site hides a network until its address is set
- Add contact details in `src/data/contact.ts`. The live site hides the contact form until `formEmail` is set
- Add final page content and product images
