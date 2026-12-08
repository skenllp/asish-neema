# Asish & Neema — Engagement Invitation Website

Plain HTML5 / CSS3 / vanilla JS (GSAP via CDN), no build step. Open `index.html` or upload the folder to any static host.

```
index.html · css/style.css · js/{app,countdown,music}.js · images/ · music/background-music.mp3
```

## Before you deploy
1. **Domain for link previews** — in `index.html`, replace every `https://YOUR-DOMAIN.com` (og:url, og:image, og:image:secure_url, twitter:image) with the real site address. WhatsApp/Facebook/X need absolute URLs.
2. **RSVP (currently commented out in `index.html`)** — remove the comment wrapper around `#rsvp` to show it. Storage: — set `RSVP_ENDPOINT` at the top of the RSVP block in `js/app.js` to a Google Apps Script Web App URL whose `doPost` stores the JSON body and replies `{"ok":true}`. Until then the form validates but shows "Online RSVP is not available yet" and never claims success.
3. **Gallery / livestream links** — add anchors inside `.moments-links` in `index.html` and remove its `hidden` attribute.
4. **Countdown** — target is `2027-01-02T11:00:00+05:30` in `js/countdown.js`; it stops at 00 after the event.
