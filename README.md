# Hamna's Beauty Salon & Bridal Studio

A polished one-page Next.js + TypeScript + Tailwind CSS website for Hamna's Beauty Salon & Bridal Studio in Johar Town, Lahore.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Replace Placeholder Images

The website is wired to local image paths so real Google Business Profile photos can be manually downloaded and placed in `public/images`.

Use these exact filenames:

- `hero-salon.jpg`
- `bridal-1.jpg`
- `bridal-2.jpg`
- `makeup-1.jpg`
- `hair-1.jpg`
- `salon-interior.jpg`
- `gallery-1.jpg`
- `gallery-2.jpg`
- `gallery-3.jpg`

Do not hotlink Google Business Profile images directly. Download the real business photos manually, rename them to the filenames above, and replace the placeholder files in `public/images`.

## Customize

- Business details and service copy live in `app/page.tsx`.
- Site metadata lives in `app/layout.tsx`.
- Replace the placeholder `metadataBase` URL in `app/layout.tsx` after the production domain is chosen.
- Global colors and theme extensions live in `tailwind.config.ts`.
- Shared UI components live in `components/`.
