// EMBERWICK — The Keeper's Last Night: the hand-in program (Node 22, standard
// library only). The game itself is plain static files under game/, and the
// screenshots under screenshots/. This program copies both into /output and
// writes /output/dossier.json, the summary the judge reads, using the vendored
// make.fun library. It runs twice in the grader and both runs must write the
// same bytes, so there is no randomness and no clock anywhere in here.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), {
    recursive: true,
  });
}

// The scorer's own caps (from the kit's gate): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse — more than 4
// screenshots or one over 256 KiB; more than 993 files in game/ or 48 MiB of
// game files in all, or a path under game/ over 1000 bytes. game/ counts
// beside /output's own 1000-entry cap, its screenshots/ and dossier.json.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier stops at its first refusal; print it, each path with the cap
  // it is over, and exit 1. The grader keeps a run's output from you, so a
  // local run (above) is where you read this before you submit.
  console.error(refusalReport(out, 'game', caps, err));
  process.exit(1);
}

// A short report of every dossier refusal in `dir`, one line each: the
// buildDossier error that stopped the run first, then the local caps the
// output is past (screenshot count and size, game file count and bytes).
// It only reads directory listings and file sizes, never file contents.
function refusalReport(
  dir: string,
  root: string,
  caps: DossierCaps,
  err: DossierError,
): string {
  const lines: string[] = [
    `dossier refused: ${err.message}${err.limit ? ` (cap: ${err.limit})` : ''}`,
  ];
  const countFiles = (path: string): { files: number; bytes: number } => {
    let files = 0;
    let bytes = 0;
    const walk = (p: string) => {
      for (const e of readdirSync(p, { withFileTypes: true })) {
        const full = join(p, e.name);
        if (e.isDirectory()) walk(full);
        else if (e.isFile()) {
          files++;
          bytes += lstatSync(full).size;
        }
      }
    };
    walk(path);
    return { files, bytes };
  };
  const game = countFiles(join(dir, root));
  if (game.files > caps.game_max_files) {
    lines.push(
      `dossier cap: ${root}/ has ${game.files} files (max ${caps.game_max_files})`,
    );
  }
  if (game.bytes > caps.game_max_bytes) {
    lines.push(
      `dossier cap: ${root}/ is ${game.bytes} bytes (max ${caps.game_max_bytes})`,
    );
  }
  const shots = readdirSync(join(dir, 'screenshots'), { withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => lstatSync(join(dir, 'screenshots', e.name)).size);
  if (shots.length > caps.screenshots.max) {
    lines.push(
      `dossier cap: ${shots.length} screenshots (max ${caps.screenshots.max})`,
    );
  }
  for (const size of shots) {
    if (size > caps.screenshots.max_bytes) {
      lines.push(
        `dossier cap: a screenshot is ${size} bytes (max ${caps.screenshots.max_bytes})`,
      );
    }
  }
  return lines.join('\n');
}
