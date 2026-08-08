# Intellinaq Website

A static, no-build website for Intellinaq — four pages (Home, Services, Core Values, Contact), plain HTML/CSS/JS. No framework, no build step required.

## Project structure

```
.
├── index.html          Home
├── services.html        Services
├── core-values.html     Core Values
├── contact.html         Contact
├── css/
│   └── styles.css       All site styles (design tokens at the top)
├── js/
│   └── main.js          Mobile nav + contact form handling
└── images/
    ├── logo.png
    ├── icons/            17 service/value icons
    └── photos/           Hero + "why work with us" photos
```

## Run locally

No build tools needed. From this folder, either:

- Open `index.html` directly in a browser, or
- Serve it locally so relative paths behave exactly like production:
  ```
  npx serve .
  ```
  or
  ```
  python3 -m http.server 8000
  ```

## Step-by-step: publish this website (for beginners)

This assumes you've never used Git or Cloudflare before. It takes about 15–20 minutes the first time.

### Part 1 — Install Git

1. Go to https://git-scm.com/downloads and download Git for your operating system (Windows/Mac/Linux).
2. Install it using the default options — just keep clicking "Next."
3. Open a terminal:
   - **Mac:** open the "Terminal" app (search for it with Spotlight, Cmd+Space).
   - **Windows:** open "Git Bash" (installed alongside Git — search for it in the Start menu).
4. Type `git --version` and press Enter. If it prints a version number, Git is installed correctly.

### Part 2 — Create a GitHub account and a new repository

1. Go to https://github.com and sign up for a free account if you don't have one.
2. Once logged in, click the **+** icon (top right) → **New repository**.
3. Give it a name, e.g. `intellinaq-website`.
4. Leave it set to **Public** (or Private if you prefer — both work with Cloudflare Pages).
5. Do **not** check "Add a README" — leave the repository completely empty.
6. Click **Create repository**. GitHub will show you a page with some commands — keep that page open, you'll need the URL shown there (it looks like `https://github.com/yourname/intellinaq-website.git`).

### Part 3 — Push this website to GitHub

1. Unzip the file I gave you (`intellinaq-website.zip`) somewhere on your computer. Inside, you'll find a folder called `site`.
2. Open your terminal and navigate into that folder. For example:
   ```bash
   cd Downloads/site
   ```
   (adjust the path to wherever you unzipped it)
3. Run these commands one at a time, pressing Enter after each:
   ```bash
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/yourname/intellinaq-website.git
   git push -u origin main
   ```
   Replace the URL in the `git remote add origin` line with the one from your own GitHub repository page (Part 2, step 6).
4. If prompted, log in with your GitHub username and password (or a browser window will pop up to authorize — follow the prompts).
5. Refresh your GitHub repository page in the browser — you should now see all your website files there.

### Part 4 — Connect Cloudflare Pages

1. Go to https://dash.cloudflare.com and sign up for a free account if you don't have one.
2. In the left sidebar, click **Workers & Pages**.
3. Click **Create application** → **Pages** tab → **Connect to Git**.
4. Authorize Cloudflare to access your GitHub account if asked, then select the `intellinaq-website` repository.
5. On the build settings screen:
   - **Project name:** whatever you like (this becomes part of your temporary URL)
   - **Production branch:** `main`
   - **Framework preset:** None
   - **Build command:** leave completely empty
   - **Build output directory:** `/`
6. Click **Save and Deploy**. Wait about 30–60 seconds.
7. Cloudflare will give you a live URL like `https://intellinaq-website.pages.dev` — click it to see your published site.

### Part 5 — (Optional) Use your own domain

1. In your new Pages project, go to the **Custom domains** tab.
2. Click **Set up a custom domain** and type in your domain (e.g. `intellinaq.com`).
3. If your domain is already using Cloudflare for DNS, it'll connect automatically in a few minutes.
4. If not, Cloudflare will show you DNS records to add at your domain registrar (GoDaddy, Namecheap, etc.) — follow the on-screen instructions.

### From now on

Every time you (or I) make a change and push it to GitHub with `git add . && git commit -m "update" && git push`, Cloudflare will automatically rebuild and update your live site within a minute or two — no need to repeat the setup.


## Important: the contact form has no backend yet

The form on `contact.html` currently only shows a placeholder message on submit — it does **not** send an email or store anything, because a static site has nowhere to send the data to. Before launch, do one of the following:

**Option A — Cloudflare Pages Functions (recommended, stays in the same project)**
Add a `functions/api/contact.js` file that receives the POST and sends it on (e.g. via an email API like Resend or Postmark, or by writing to a database). Then update the `<form>` in `contact.html` to POST to `/api/contact`, and replace the JS in `js/main.js` with a real `fetch()` call.

**Option B — A form service**
Point the form at a service like Formspree or Basin, which handles submissions and emails you directly with minimal setup — no backend code needed.

## Notes on the icons

The 6 homepage/services icons for Strategic Sourcing, Supplier Verification, Commercial Negotiation, Supply Chain Optimisation, Global Logistics & Trade Finance, and Strategic Partnerships were supplied by you.

The remaining 11 icons (10 additional Services categories + 6 Core Values) were generated programmatically to visually match your set (same circle-outline, black line-art style). They're solid as placeholders — if any feel less polished once live, consider swapping in a matching icon from a library like Flaticon or the Noun Project, or having a designer refine them.

## Design tokens

Colors, fonts, spacing, and radius values are all defined as CSS custom properties at the top of `css/styles.css` — change a value once there and it updates sitewide. Brand colors (navy `#0a1a6b`, sky blue `#6fc7ff`) were sampled directly from your logo; the warm amber accent (`#d98a3d`) was added to meet the "warm colours" brief while staying complementary to the brand palette.
