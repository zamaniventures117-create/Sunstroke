# Sunstroke website

The landing page and privacy policy for the mobile game Sunstroke. Built with Next.js, React and TypeScript. This folder is a complete project and does not use anything from the game's folder.

## Run it

```bash
npm install
npm run dev         # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```

## Before launch

1. Add the Google Play address to `src/config/site.ts` once the game is live.
2. Point `sunstroke.live` at the host, and make sure `support@sunstroke.live` receives mail. Production builds use `https://sunstroke.live` unless `SITE_URL` is set.
3. Give Google Play the privacy policy address: `https://sunstroke.live/privacy`.

## Host it

Any host that runs Next.js works. If this folder sits inside a larger repository, set the host's root directory to `website`.

## Where things are

| Folder | Contents |
| --- | --- |
| `src/app` | Pages, metadata, sitemap and icons |
| `src/components` | One component and one stylesheet per section |
| `src/config` | Name, contact details and links |
| `src/images`, `src/fonts` | Game pictures and self-hosted fonts |

If the game changes how it handles data, update `src/app/privacy/page.tsx` and `policyDate` before releasing it.
