/* Vstup do hry Ghoskate: databáza overí admina a vydá kľúč, ním sa balík hry rozbalí priamo v prehliadači.
   Kto nie je admin, kľúč nedostane a zo súboru hra.bin nič neprečíta. */
import { CONFIG } from '/data.js';

const gate = document.getElementById('gate'), msg = gate.querySelector('p');
const say = (t, busy) => { msg.textContent = t; gate.toggleAttribute('data-busy', !!busy); };
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

async function open() {
  const sb = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'gosko-auth' } });
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return say('Hra je zatiaľ len pre adminov. Najprv sa prihlás.');
  const { data, error } = await sb.from('ghoskate_access').select('key').eq('id', 'hra').maybeSingle();
  if (error) throw error;
  if (!data) { document.getElementById('in').hidden = true; document.getElementById('in').style.display = 'none'; return say('Tento účet nemá prístup. Hra je zatiaľ len pre adminov.'); }
  const key = await crypto.subtle.importKey('raw', bytes(data.key), 'AES-GCM', false, ['decrypt']);
  const load = async name => {
    const res = await fetch('/ghoskate/hra/' + name, { cache: 'no-cache' }); if (!res.ok) throw new Error(name + ' ' + res.status);
    const raw = new Uint8Array(await res.arrayBuffer()), zip = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.subarray(0, 12) }, key, raw.subarray(12));
    return JSON.parse(await new Response(new Blob([zip]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
  };
  /* hra si tu berie ten istý profil (ducha, dosku, vybavenie a level) a obrázky parkov do menu */
  const foto = load('parky.bin').then(f => Object.fromEntries(Object.entries(f).map(([id, b]) => [id, URL.createObjectURL(new Blob([bytes(b)], { type: 'image/webp' }))])));
  foto.catch(() => {}); window.GOSKO = { sb, user: session.user, foto: () => foto };
  say('Načítavam hru', true);
  const game = await load('hra.bin');
  const css = document.createElement('style'); css.textContent = game.css;
  document.head.querySelector('style').remove(); document.head.append(css); document.body.innerHTML = game.html;
  const back = document.querySelector('#top p'); if (back) back.innerHTML = '<a href="./" style="color:inherit;pointer-events:auto;display:inline-block;padding:6px 0">Späť na GOSko</a>';
  const url = URL.createObjectURL(new Blob([game.js], { type: 'text/javascript' })); await import(url); URL.revokeObjectURL(url);
}
open().catch(e => { console.error(e); if (document.getElementById('gate')) say('Hru sa nepodarilo načítať. Skontroluj internet a skús to znova.'); });
