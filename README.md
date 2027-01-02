# Clean Your Drive website

Static site for the Clean Your Drive Mac app, served at https://cleanyourdrive.taotao.au.

- `content.mjs`: all text, in English and Simplified Chinese.
- `build.mjs`: turns it into pages in `dist/`. No dependencies.
- `static/`: styles, the script for the panel and the TV, and images, copied as they are.
- `scripts/render-drives.swift`: draws the drives and the photos on the home page (macOS, Metal).

The panel on the home page is HTML that copies the app's own. Clicking a drive's icon in it opens a made-up Finder window, and clicking its row shows its options. When the app's panel or its words change, change
`livePanel` in `build.mjs` and `panel` in `content.mjs`.

```bash
node build.mjs
python3 -m http.server 3107 --directory dist
```

To redraw the pictures (add a sample count such as 200 for a quick look):

```bash
swift scripts/render-drives.swift /tmp/drives 6000
for n in stick card ssd loose pulled; do cwebp -q 86 -alpha_q 90 -m 6 /tmp/drives/$n.png -o static/$n.webp; done
for i in 1 2 3 4; do cwebp -q 80 -resize 800 600 /tmp/drives/photo-$i.png -o static/photo-$i.webp; done
```

The support and privacy pages show the address in the `CONTACT_EMAIL` environment variable. Local builds show
a placeholder without it; builds on Vercel stop.

The app links to `/privacy` and `/zh-hans/privacy`, and the App Store listing to `/support`. Keep those addresses.

When the app is on the App Store, set `appStoreId` in `content.mjs`. That turns "Coming soon" into a download
button and adds Safari's App Store banner.
