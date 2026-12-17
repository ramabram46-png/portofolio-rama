import { Plus_Jakarta_Sans, JetBrains_Mono, Baloo_2, Caveat } from 'next/font/google';

export const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

// Fusion A (17 Des 2026) — chunky rounded display for the hero name, section
// titles and stickers. Baloo 2 ExtraBold is the closest open match to the
// mockup's bubbly lettering. SIL OFL 1.1, Ek Type
// (https://github.com/EkType/Baloo2). Served locally by next/font.
export const chunky = Baloo_2({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-baloo',
  display: 'swap',
});

// Fusion A — handwriting for the "Hello, I'm" stickers and doodle notes.
// Caveat, SIL OFL 1.1, Impallari Type
// (https://github.com/googlefonts/caveat). Served locally by next/font.
export const hand = Caveat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-caveat',
  display: 'swap',
});
