# Ashwini Upadhyay — Personal Profile Site

Everything the site needs is in this folder: `index.html` (the whole site)
and `api/chat.js` (a small serverless function for the AI chat). Deploy
this folder as-is to Vercel or Netlify — no build step required.

The site works immediately with placeholders. To make chat, scheduling,
and messaging fully live, do the three setup steps below (15–20 minutes
total, all free tiers).

---

## 1. Deploy the site

1. Create a free GitHub account (if you don't have one) and a new
   repository.
2. Upload this whole folder (`index.html`, `api/chat.js`, this README)
   to that repository.
3. Go to vercel.com, sign in with GitHub, click "Import Project," and
   pick the repo. Vercel auto-deploys it — you'll get a live URL like
   `your-site.vercel.app` within a minute or two.

## 2. Turn on real AI chat (currently uses a local fallback)

1. Go to console.anthropic.com and create an account (separate login
   from Claude.ai). Generate an API key under "API Keys."
2. Add a small amount of credit — a few dollars covers a lot of
   personal-site traffic (each reply typically costs a fraction of a
   cent).
3. In your Vercel project → Settings → Environment Variables, add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: the key you just created
4. Redeploy (Vercel does this automatically on the next push, or click
   "Redeploy" in the dashboard).
5. That's it — `api/chat.js` is already wired to this and index.html
   already calls it. If you skip this step, the chat widget still
   works using its built-in local answers, so nothing breaks.

## 3. Turn on scheduling (Calendly, free)

1. Create a free account at calendly.com and set your event type
   (e.g. "30 Minute Meeting") with your real availability.
2. Copy your scheduling link, e.g. `calendly.com/your-name/30min`.
3. In `index.html`, find the line containing
   `data-url="https://calendly.com/YOUR-CALENDLY-LINK...`
   and replace `YOUR-CALENDLY-LINK` with your actual link.
4. Push the change — the embed will show your real, live availability.

## 4. Turn on message auto-replies (EmailJS, free up to 200/month)

1. Create a free account at emailjs.com and connect your Gmail (or
   other provider) as an Email Service.
2. Create two templates:
   - **notify** — sent to you, containing the visitor's name, email,
     and message.
   - **autoreply** — sent to the visitor, confirming you received
     their message and will follow up.
3. From the EmailJS dashboard, copy your Public Key, Service ID, and
   the two Template IDs.
4. In `index.html`, find the four `EMAILJS_...` constants near the
   bottom of the `<script>` block and replace the placeholder values
   with your real ones.
5. Push the change — the "Send a message" form on the site will now
   email you and auto-reply to visitors.

---

## What's already live with zero setup

- The full profile, experience timeline, and skills sections.
- The chat widget, using local answers built from your profile.
- The layout, responsive down to mobile.

## Ongoing cost

- Hosting (Vercel/Netlify): free at this scale.
- Calendly: free tier.
- EmailJS: free up to 200 messages/month.
- Claude API: pay-as-you-go, typically a few dollars a month or less
  for a personal site's chat traffic.
