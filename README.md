# Clean Your Drive website

Static site for the Clean Your Drive Mac app, served at https://cleanyourdrive.taotao.au.

- `content.mjs`: all text, in English and Simplified Chinese.
- `build.mjs`: turns it into pages in `dist/`. No dependencies.
- `static/`: styles, the demo script and images, copied as they are.

```bash
node build.mjs
python3 -m http.server 3107 --directory dist
```

The support and privacy pages show the address in the `CONTACT_EMAIL` environment variable. Local builds show
a placeholder without it; builds on Vercel stop.

The app links to `/privacy` and `/zh-hans/privacy`, and the App Store listing to `/support`. Keep those addresses.

When the app is on the App Store, set `appStoreId` in `content.mjs`. That turns "Coming soon" into a download
button and adds Safari's App Store banner.
