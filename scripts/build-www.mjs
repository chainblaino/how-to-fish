// Copies the game into www/, the folder Capacitor bundles into the app.
//
// An explicit allow list, not "everything but": the repo root also holds the
// Firebase admin key, the Clancy authoring tools and Firestore rules, and none
// of those may ever ship inside an app anyone can unzip.
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www');

const SHIP = [
  'index.html',
  'freshwater fish',
  'saltwater fish',
  'gender',
  'npc',
  'npc boat',
  'boss',
  'boss boat',
  'pets',
  'sets',
  'skin tone',
  'skins',
  'scenes',
  'shimmer freshwater fish',
  'shimmer saltwater fish',
  'blaino',
  'pet skins',
];

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const item of SHIP) {
  const src = join(root, item);
  if (!existsSync(src)) throw new Error('build-www: missing ' + item);
  cpSync(src, join(out, item), {
    recursive: true,
    filter: (p) => !p.endsWith('.DS_Store'),
  });
}
// The in-app loading screen shows the same art as the native launch screen,
// so the hand-off is seamless. One copy lives in the iOS asset catalog.
const splash = join(root, 'ios/App/App/Assets.xcassets/Splash.imageset');
mkdirSync(join(out, 'launch'));
for (const f of ['splash-iphone.png', 'splash-ipad.png']) {
  cpSync(join(splash, f), join(out, 'launch', f));
}
console.log('build-www: copied ' + SHIP.length + ' items and the launch art into www/');
