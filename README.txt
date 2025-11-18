
# Happy Birthday, Miss Sayna 💖 — Static Site

A sweet, mobile-first one-page website gift with hero, gallery, surprise video,
confetti, letter modal, and music toggle.

## Quick Start (Local)
- Open `index.html` in a modern browser.
- (Optional) Put an MP3 file as `music.mp3` next to `index.html` for background music.
- (Optional) Add a video as `assets/video/collage.mp4` and uncomment the `<source>` tag in `index.html`.

## Deploy (Netlify)
1) Go to https://app.netlify.com/ and create a site from your folder.
2) Drag-and-drop the `birthday-sayna-site` folder or upload the ZIP.
3) After deploy, go to **Site Settings → Domain Management** and add your custom domain:
   - Buy `sayna-birthday.online` from your registrar (Namecheap, Google Domains, etc.).
   - Add an **A record** to Netlify's DNS or point nameservers to Netlify.
   - Add a **CNAME** from `www` to your Netlify subdomain if desired.
4) Enable HTTPS (Netlify auto-provisions Let's Encrypt).

## Deploy (Vercel)
1) https://vercel.com → New Project → Import as a static site.
2) Once deployed, add your domain `sayna-birthday.online` in **Settings → Domains**
   and follow the DNS steps (A record / CNAME per Vercel instructions).

## Customize
- Replace images in `assets/imgs/photo1.jpg` ... `photo4.jpg` with your own.
- Put song as `music.mp3` at project root.
- For the video collage, add a file at `assets/video/collage.mp4` and enable the <source> tag.
- Edit text in `index.html` — look for sections 'hero', 'letter', 'reasons'.

Made with ❤️ — Your 🐼 Panda
