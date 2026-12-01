# Flora Apostolidou — Nail & Beauty Studio

Website demo link: https://heroic-cendol-4fef7b.netlify.app

## Folders

| Folder | What it is | How to open |
|---|---|---|
| `website/` | The public website (Greek/English): services, gallery, reviews, contact, 5-step booking with several services, client login and "Τα ραντεβού μου", admin login through the website. | Open `website/index.html` in a browser, or run a local server (below). |
| `admin/` | The admin prototype: Diary (drag/resize appointments, breaks/leave), client records, new client form, services, gallery, reviews, settings (hours, staff rotas, holidays, online rules). | Open `admin/index.html` in a browser. |
| `nextjs-backend/` | Real backend code for Next.js + Supabase + Stripe: database tables, booking/deposit API, Stripe webhook, login/register, roles (customer/admin), protected /admin. | Copy into a Next.js project (see below). |

## Editing the website

- **Services, prices, opening hours, texts, gallery, reviews:** `website/js/content.js` (Greek and English).
- **Photos:** see `website/images/IMAGES.md`. Replace a placeholder with a real photo using the same file name, or update the path in `content.js`.
- **Admin email for login through the website:** `adminEmails` in `content.js` (demo password: any 8+ characters).
- **Phone / email / WhatsApp:** `studio` in `content.js`. The WhatsApp button appears when `whatsapp` is set.

## Run locally

```bash
cd website
npx serve .        # or: python -m http.server 5500
```

## What is still demo (needs connecting)

Search the code for `CONNECT HERE`.

1. **Available times** on the website are demo. Real times come from the `bookings` table + staff schedules.
2. **Booking submit** → `POST /api/checkout` (in `nextjs-backend/app/api/checkout/route.ts`) → Stripe deposit → webhook confirms.
3. **Client login** (email link) → `supabase.auth.signInWithOtp`.
4. **Admin login** (password) → `supabase.auth.signInWithPassword` + `profiles.role = 'admin'`.
5. **Admin data** (appointments, clients) is sample data in the browser; connect it to Supabase.

## Backend setup (Next.js)

```bash
npx create-next-app@latest flora --typescript --app
cd flora
npm i stripe @supabase/supabase-js @supabase/ssr
```

Then copy the contents of `nextjs-backend/` into the project, run `schema.sql` and `schema-auth.sql` in the Supabase SQL editor, and fill `.env.local` from `.env.example`.
If you use Next.js 16, rename `middleware.ts` to `proxy.ts` (check the Next.js docs).
