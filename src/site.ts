export const GITHUB = 'https://github.com/anonymousknight07/noBound';

/**
 * The installers are on the release page of this repository, under a tag such as v1.2.0.
 * For a new version, publish its release first. Then change the version and the sizes here.
 */
export const VERSION = '1.2.0';
const RELEASE = `${GITHUB}/releases/download/v${VERSION}`;

export interface File {
  href: string;
  name: string;
  size: string;
}

/** `mac` stays empty until a build has been tried on a Mac. Fill it in and the button appears. */
export const FILES: { windows: File; linux: File[]; mac: File[] } = {
  windows: { href: `${RELEASE}/noBound-Setup-${VERSION}.exe`, name: 'Installer', size: '79 MB' },
  linux: [
    { href: `${RELEASE}/noBound-${VERSION}-linux-amd64.deb`, name: 'Ubuntu, Debian (.deb)', size: '72 MB' },
    { href: `${RELEASE}/noBound-${VERSION}-linux-x86_64.AppImage`, name: 'Other (.AppImage)', size: '103 MB' },
  ],
  mac: [],
};

export const STORY = 'https://akshath.vercel.app/blog/the-story-behind-nobound';
export const AUTHOR = 'https://github.com/anonymousknight07';
