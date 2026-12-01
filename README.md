# Real Estate Client Website Template

A fast, mobile-first, single-page real estate website built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build tools, and no `npm` dependencies.

Everything client-specific lives in [`config.js`](./config.js), allowing you to rebrand the entire site for a new agency in under an hour.

## Project Structure

```text
├── index.html      # Semantic page structure
├── styles.css      # Responsive styling & CSS theme variables
├── script.js       # Renders config.js data, filters, WhatsApp links, and form handling
├── config.js       # ALL client branding, colors, listings, testimonials, and endpoints
├── assets/         # Logo and favicon files
└── README.md
```

---

## 1. How to Rebrand via `config.js`

Open `config.js` in any text editor and update the sections below:

1. **Brand Identity (`businessName`, `tagline`, `seoDescription`, `logo`, `favicon`)**
   - Drop the client's logo and favicon into the `assets/` folder and update the file paths (e.g., `"assets/client-logo.png"`).
2. **Colors (`colors`)**
   - Set `primary`, `accent`, `background`, and `text` hex codes. These automatically update CSS variables across buttons, headers, badges, and sections.
3. **Contact & Socials (`whatsapp`, `phone`, `email`, `officeAddress`, `instagram`)**
   - Enter `whatsapp` in international format with **digits only** (e.g., `"2348012345678"` — no `+` or spaces).
4. **Hero, Stats, Benefits & Process (`hero`, `stats`, `benefits`, `steps`)**
   - Swap the hero headline, subheadline, background photo, and trust numbers to match the client's track record.
5. **Listings (`listings`)**
   - Add or edit property objects. Keep `status` as `"For Sale"` or `"For Rent"` so the filter buttons work automatically.
   - Use local images in `assets/` or optimized Unsplash URLs (`?auto=format&fit=crop&w=900&q=80`).
6. **Testimonials (`testimonials`)**
   - Replace the 3 sample reviews with real client quotes.

> **Tip:** Save the file and refresh your browser to see every change immediately.

---

## 2. How to Add Your Web3Forms Key

The inquiry form submits directly to [Web3Forms](https://web3forms.com) with no backend server required:

1. Visit [https://web3forms.com](https://web3forms.com) and enter the client's email address to receive a free **Access Key**.
2. Open `config.js` and find Section 10 (`web3formsAccessKey`).
3. Replace `"YOUR_WEB3FORMS_ACCESS_KEY"` with the key sent to your email:
   ```js
   formEndpoint: "https://api.web3forms.com/submit",
   web3formsAccessKey: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
   ```
4. Submit a test inquiry on the live site to confirm emails arrive in the client's inbox.

---

## 3. How to Deploy to Vercel (or Netlify)

Because this is a pure static site, no build command or configuration file is needed.

### Option A: Deploy with Vercel Web Dashboard (No CLI needed)
1. Push this folder to a GitHub, GitLab, or Bitbucket repository (or drag-and-drop on Netlify Drop).
2. Log in to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your repository.
4. Leave **Framework Preset** as `Other`, **Build Command** empty, and **Output Directory** empty (`.`).
5. Click **Deploy**. Your site will be live in under a minute.

### Option B: Deploy with Vercel CLI
```bash
npx vercel
```
Follow the prompts (accept the default directory `.` and no build step). Run `npx vercel --prod` when ready for production.

