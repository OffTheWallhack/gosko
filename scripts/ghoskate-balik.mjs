/* Zabalí hru Ghoskate do ghoskate/hra/hra.bin a obrázky parkov do parky.bin (esbuild → gzip → AES-GCM).
   Spustenie: GHOSKATE_KEY=<base64 kľúč z tabuľky ghoskate_access> node scripts/ghoskate-balik.mjs <priečinok hry> <cesta k esbuild>
   Zdrojový kód hry ani kľúč do tohto verejného repozitára nepatria. */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { createCipheriv, randomBytes } from 'node:crypto';
import { createRequire } from 'node:module';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [src, esb] = process.argv.slice(2).map(p => resolve(p)), key = Buffer.from(process.env.GHOSKATE_KEY || '', 'base64');
if (!src || !esb || key.length !== 32) { console.error('Chýba priečinok hry, esbuild alebo GHOSKATE_KEY (32 bajtov v base64).'); process.exit(1); }
const { buildSync } = createRequire(import.meta.url)(esb);
const js = buildSync({ entryPoints: [join(src, 'app.js')], bundle: true, format: 'esm', minify: true, write: false, external: ['three', 'three/addons/*'], charset: 'utf8', target: 'safari16' }).outputFiles[0].text;
const html = readFileSync(join(src, 'index.html'), 'utf8').match(/<body>([\s\S]*)<\/body>/)[1].replace(/<script type="module"[\s\S]*?<\/script>/, '');
/* každý súbor má vlastný iv; na začiatku je iv, na konci značka pravosti */
const pack = (name, obj) => {
  const zip = gzipSync(JSON.stringify(obj), { level: 9 }), iv = randomBytes(12), c = createCipheriv('aes-256-gcm', key, iv), out = Buffer.concat([iv, c.update(zip), c.final(), c.getAuthTag()]);
  writeFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'ghoskate', 'hra', name), out); console.log(`${name} ${(out.length / 1024).toFixed(0)} kB`);
};
pack('hra.bin', { js, html, css: readFileSync(join(src, 'style.css'), 'utf8') });
const dir = join(src, 'img', 'parky');
pack('parky.bin', Object.fromEntries(readdirSync(dir).filter(f => f.endsWith('.webp')).map(f => [f.slice(0, -5), readFileSync(join(dir, f)).toString('base64')])));
