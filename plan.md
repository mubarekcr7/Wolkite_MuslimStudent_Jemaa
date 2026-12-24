# Final website update plan

## Required outcomes

- Preserve the uploaded final visual direction, local image assets, and Donate/Gallery pages while retaining the managed database-backed news, programs, bilingual English/Amharic fields, verified hadith, and mosque-history placeholder.
- Add smooth scroll-reveal animation across public pages with a reduced-motion fallback.
- Make every public Join us CTA lead to a real student membership form with full name, student ID, department, and year.
- Persist join requests in the managed database and expose them to admins with status updates.
- Provide a temporary database-backed admin login using username `admin` and password `1234`, then require the administrator to replace those credentials from Settings. Store only a salted password hash and durable sessions.
- Keep existing Manus OAuth admin access working for accounts already assigned the admin role.

## Design decisions

The design movement is editorial Islamic campus minimalism: forest green, warm sand, moss, and sun-gold accents with Arabic and Amharic typography. The site uses generous editorial spacing, rounded translucent navigation, image-led hero moments, and restrained motion that reveals content as the visitor scrolls. Public page sections reveal from a small vertical offset; reduced-motion users see the content immediately.

Join requests appear in the existing support section as a calm, prominent form beside the community message. The admin workspace gains a Join requests tab and Settings tab without adding decorative imagery to the operational interface.

## Project structure

- `client/src/components/ScrollAnimations.tsx`: observes page sections and applies accessible reveal classes.
- `client/src/components/JoinForm.tsx`: bilingual student membership form used from the Home page.
- `client/src/pages/Admin.tsx`: admin login, content CRUD, join-request review, and credential settings.
- `server/adminAuth.ts`: password hashing, default-account bootstrap, durable sessions, and credential updates.
- `server/joinDb.ts`: join-request reads and writes.
- `server/contentDb.ts`: existing news and program reads and writes.
- `drizzle/schema.ts`: admin account/session and join-request tables.
- `server/_core/context.ts` and `server/_core/trpc.ts`: custom admin-session recognition alongside Manus OAuth admin roles.
- `client/src/index.css`: uploaded final visual system plus reveal, join, admin, and responsive styles.

## Admin media update
Local news and program images are selected in the browser and sent through the authenticated admin tRPC procedure to the existing managed public-storage helper. The database stores only the stable `/manus-storage/public/...` address; the admin editor shows a preview before a record is published. Academic programs now carry the same optional image field as news and render it on the public Programs page. The editor uses grouped identity, media, and content sections with responsive actions and bilingual helper text.
