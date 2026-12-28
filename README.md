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

1. Fill in `src/config/site.ts`: the organisation's name, the contact email, and later the Google Play address.
2. Set `SITE_URL` to the public address in the hosting settings. `.env.example` shows the format.
3. Give Google Play the address of `/privacy`.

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
