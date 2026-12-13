// Aube sur le Lac — point d'entrée make.fun (Node 22, bibliothèque standard).
// Copie game/ et screenshots/ vers la sortie, puis écrit dossier.json
// avec buildDossier de vendor/makefun-game.ts (copie du kit, inchangée).
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const racine = fileURLToPath(new URL('.', import.meta.url));
const sortie = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(sortie, { recursive: true });
cpSync(join(racine, 'game'), join(sortie, 'game'), { recursive: true });
mkdirSync(join(sortie, 'screenshots'), { recursive: true });
if (existsSync(join(racine, 'screenshots'))) {
  cpSync(join(racine, 'screenshots'), join(sortie, 'screenshots'), { recursive: true });
}

const plafonds = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(sortie, plafonds);
  writeFileSync(join(sortie, 'dossier.json'), dossier);
  console.log('Aube sur le Lac : dossier.json écrit dans ' + sortie + ' (' + dossier.length + ' octets)');
} catch (erreur) {
  if (erreur instanceof DossierError) {
    console.error('dossier refusé : ' + erreur.message);
    process.exitCode = 1;
  } else {
    throw erreur;
  }
}
