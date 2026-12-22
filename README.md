# EHK Global Solutions website

Website for **EHK Global Solutions Ltd**, a management consulting firm.
Multi-page, built with Next.js 14 (App Router), TypeScript and Tailwind CSS, and
exported as plain static files that run on any web server.

| | |
|---|---|
| Pages | Home, About, Services, eight service pages, Contact, Privacy, 404 |
| Output | `out/` folder of HTML, CSS and JavaScript. No Node server needed. |
| Fonts | Newsreader and Hanken Grotesk, self-hosted through Fontsource (SIL Open Font Licence) |
| Brand | Logo mark built as SVG (`src/components/ehk-mark.tsx`), green `#1F3D2B`, steel blue `#6789AB` |

shadcn/ui is the default in other projects. It is left out here on purpose: the site has
no complex widgets, and the few controls it has (menu, form) are small and hand-built.

## Run it

```bash
npm install
cp .env.example .env.local     # optional, see "Settings"
npm run dev                    # http://localhost:3000
```

## Build and put it online

```bash
npm run build                  # writes the finished site to ./out
```

Upload **everything inside `out/`** (including the hidden `.htaccess`) to the web root of your
server, for example `public_html`.

- **Apache or cPanel:** works as is. `.htaccess` sets the 404 page, caching and security headers.
- **Nginx:** use something like

  ```nginx
  root /var/www/ehk/out;
  index index.html;
  error_page 404 /404.html;
  location / { try_files $uri $uri/ =404; }
  location /_next/static/ { expires 1y; add_header Cache-Control "public, immutable"; }
  ```

Rebuild and re-upload after any change. `NEXT_PUBLIC_*` settings are baked in at build time.

## Settings (`.env.local`)

All optional. Anything left empty is simply not shown on the site.

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Live address, no trailing slash. Turns on the sitemap, canonical links and the share image address. **Set this before launch.** |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shown on Contact and in the footer. Also used by the form if no endpoint is set. |
| `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_CONTACT_ADDRESS` | Shown on Contact and in the footer. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Where the enquiry form posts. |

### The enquiry form

A static site cannot send email by itself, so the form has three modes. It never pretends to have sent something it did not.

1. **Endpoint** (`NEXT_PUBLIC_FORM_ENDPOINT` set): posts JSON and shows a thank-you only if the server answers OK.
   Use the small script in `server/` on your own server (it sends through your email host's SMTP login),
   or a form service such as Formspree.
2. **Email fallback** (only `NEXT_PUBLIC_CONTACT_EMAIL` set): opens the visitor's email app with the message ready.
3. **Not connected** (neither set): shows a clear "not connected" notice. This is what you see now.

Running the endpoint script:

```bash
cd server
npm install
cp .env.example .env            # fill in SMTP details, MAIL_TO, ALLOWED_ORIGIN
node --env-file=.env contact-server.mjs
```

Keep it running with your host's Node app manager or `pm2`, put it behind HTTPS, then set
`NEXT_PUBLIC_FORM_ENDPOINT` to its public address and rebuild. With no SMTP settings it runs
as a dry run and answers with an error, so the site never reports a false success.

## The hero video

Drop `hero.mp4` (and optionally `hero.webm`) into `public/media/`, rebuild, done. Specs and a
compression command are in `public/media/README.txt`. With no file the page uses the Nairobi
aerial photograph with a slow push-in. A video gets a visible **Pause video** button, stays off
for visitors with reduced motion or data saver, and the photograph is its poster.

## Changing the words and photos

| To change | Edit |
|---|---|
| Services (names, descriptions, questions, photo) | `src/lib/services.ts` |
| About text, values, approach steps, audiences | `src/lib/content.ts` |
| Name, tagline, contact settings | `src/lib/site.ts` |
| Add a founder section to About | `src/lib/founder.ts` (hidden until filled in) |
| Home page layout | `src/app/page.tsx` |
| Colours and type sizes | `tailwind.config.ts`, `src/app/globals.css` |

Photographs are prepared by script, not used raw. `npm run images -- --src "<folder>"` crops each
photo, paints out advertising murals visible in the Nairobi aerial, applies the green-and-steel
tone so the set matches, and writes sized WebP files to `public/images`. `npm run brand`
regenerates the favicon, app icons, share image and logo files in `public/brand`.
Requires Python with Pillow, NumPy and OpenCV.

## Things to confirm with your dad before launch

- **The wording.** Almost all copy comes from the company profile. These bits were written for the site and need his OK:
  the three "How we work" steps, the three questions under each service, the "What happens next" list, the
  one-line descriptions of each audience, the intro to About, and the Privacy page (a draft; have it checked).
- **Real contact details** (email, phone, address) and the **domain**.
- **A founder name, role, short bio and portrait**, if he wants a Leadership section.
- **Numbers or client names.** None are on the site, on purpose. Add them only when they are real and he has agreed.
- **The logo meaning.** Confirm what EHK stands for if he wants it spelled out anywhere.
- **Photo licences**, see `docs/ASSETS.md`.

## Quality checks done

Built clean with no type errors. Every page passed an automated accessibility scan (axe, WCAG 2.1 AA) at
desktop and mobile widths with no violations, and none scroll sideways. Checked by hand: keyboard use, skip link,
mobile menu (focus stays inside, Esc closes, scroll locks), reduced motion, the form in all three modes
and the honeypot, `/contact/?topic=<service>` preselecting a topic.

## Files and folder names

Folder and file names are lower-case with hyphens and imports match them exactly. A previous project had a
build fail because of upper/lower-case differences on a OneDrive-synced folder, so keep it that way if you
rename anything. `C:\dev` is not synced by OneDrive, which avoids the problem.
