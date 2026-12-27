<img width="506" height="133" alt="noBound" src="https://github.com/user-attachments/assets/984f261c-2d89-454e-bf35-4cc2e49431b6" />

The story of noBound began in late 2024, during one of those late-night coding sessions that every developer knows too well. I was struggling with a particularly tricky algorithm problem, switching between multiple tabs, Stack Overflow threads, and documentation pages. The frustration was real - not because the problem was unsolvable, but because the process of finding help was so fragmented and time-consuming.

noBound is what came out of that: a small app for Windows and Linux that reads the coding problem on your screen and gives you one hint at a time. The solution stays closed until you open it. Download it at [nobound.vercel.app](https://nobound.vercel.app/).

This repository holds the website.

## Work on it

```sh
pnpm install
pnpm dev
pnpm build
```

## Publish a new version of the app

1. Put the files from the app's `release/` folder in `public/`: `noBound-Setup-<version>.exe`, the `.deb` and the `.AppImage`. GitHub refuses files over 100 MiB (104.8 MB), and the AppImage is close to that.
2. Change the version and sizes in `src/site.ts`.

The Mac row on the page stays without a link until `FILES.mac` in `src/site.ts` has a file.
