// news-image-20261203 - "The World in One Day", Thursday 3 December 2026.
//
// The entry is a single 1024x1024 PNG (entry.png, beside this file) summing
// up that day's world news in six panels: Russia's deadly strikes across
// Ukraine, the tanker mine in the Strait of Hormuz, the Papua-linked unrest
// in Indonesia, Nepal's flood toll, the US Epstein files bill and Nvidia's
// Senate hearing over China chips. This program's only job is to put those
// exact bytes where the grader reads them, so every run is identical.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), target);
chmodSync(target, 0o644);
