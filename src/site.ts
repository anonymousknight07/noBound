/** Change these together with the files in /public. */
export const VERSION = '1.2.0';

export interface File {
  href: string;
  name: string;
  size: string;
}

/** `mac` stays empty until a build has been tried on a Mac. Fill it in and the button appears. */
export const FILES: { windows: File; linux: File[]; mac: File[] } = {
  windows: { href: `/noBound-Setup-${VERSION}.exe`, name: 'Installer', size: '79 MB' },
  linux: [
    { href: `/noBound-${VERSION}-linux-amd64.deb`, name: 'Ubuntu, Debian (.deb)', size: '72 MB' },
    { href: `/noBound-${VERSION}-linux-x86_64.AppImage`, name: 'Other (.AppImage)', size: '103 MB' },
  ],
  mac: [],
};

export const GITHUB = 'https://github.com/anonymousknight07/noBound';
export const STORY = 'https://akshath.vercel.app/blog/the-story-behind-nobound';
export const AUTHOR = 'https://github.com/anonymousknight07';
