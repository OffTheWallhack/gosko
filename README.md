# GOSko web

Stránky: úvod s 3D doskou, rebríček, eventy a kalendár, stránky eventov s videom,
jazdci s vlastnou doskou, odznakmi a zdieľateľnou kartou, mapa spotov od komunity,
stavebnica skateparku s top 10, shop (zatiaľ zber záujmu), pre partnerov s media
kitom a „Zavolaj si GOSko“, odber noviniek, vstupné QR passy a skrytý admin
na adrese `#/admin` so skenerom na check-in (`#/admin/scan`).

Web sa dá pridať na plochu telefónu ako appka a funguje aj bez signálu
(okrem vecí, ktoré potrebujú internet: mapa, video, formuláre).

## Súbory

```
index.html            kostra stránky
data.js               VŠETOK OBSAH: eventy, výsledky, partneri, produkty
assets/app.js         stránky a logika
assets/board.js       3D doska s nálepkami
assets/park.js        stavebnica skateparku
assets/store.js       ukladanie (prehliadač alebo Supabase)
assets/badges.js      odznaky jazdcov (počítajú sa z výsledkov)
assets/card.js        zdieľateľná karta jazdca (Instagram Story)
assets/map.js         mapa spotov (Leaflet + OpenStreetMap)
assets/qr.js          QR passy a skener na check-in
assets/pwa.js         pridanie na plochu
sw.js                 offline režim (pri väčšej zmene zvýš VERSION)
manifest.webmanifest  nastavenie appky na ploche
icons/                ikony appky
assets/style.css      vzhľad
img/                  logo a fotky
supabase-setup.sql    databáza pre ostrý režim
supabase-seed-events.sql  skate eventy doma a vo svete do kalendára (sezóna 2026)
```

## 1. Nahratie na GitHub (zadarmo)

1. Na github.com vytvor repozitár, napr. `gosko`.
2. **Add file → Upload files** a pretiahni tam celý obsah priečinka
   (aj priečinky `assets` a `img`).
3. **Settings → Pages → Branch: main, / (root) → Save.**
4. O minútu-dve beží web na `https://tvojemeno.github.io/gosko/`.

Web treba otvárať cez túto adresu. Ak otvoríš `index.html` priamo z počítača
dvojklikom, prehliadač moduly nenačíta.

## 2. Bežná údržba: `data.js`

- **Nový event:** skopíruj blok v `EVENTS` a uprav ho. Dostane nálepku na doske.
- **Výsledky:** do `results` zapíš mená v poradí umiestnenia. Rebríček,
  profily jazdcov a ich dosky sa prepočítajú samy.
- **Žilina:** doplň `date`, `place`, `stickerDate` a `results`.
- **Fotky:** nahraj ich do `img/` a pridaj do `photos` pri evente.
  Ideálne `.webp` alebo `.jpg` s šírkou okolo 1400 px.
- **Autor fotiek:** `SITE.photoCredit`. **Kontaktný e-mail:** `SITE.email`.
- **Bodovanie:** `POINTS`.
- **Video:** pri evente `video: { youtubeId: '…' }` (ID je časť odkazu za `youtu.be/`).
- **Event na mape:** pri evente doplň `lat` a `lng` (súradnice skopíruješ
  z Google Maps: podrž prst na mieste).

Na jednej doske je miesto na 8 nálepiek, jazdec vidí tie najnovšie.

## 3. Ukážkový vs. ostrý režim

Kým je `CONFIG` v `data.js` prázdny, všetko funguje, ale formuláre, parky
a hlasy sa ukladajú len v prehliadači toho, kto ich poslal. Na ukážku partnerom
to stačí. Na skutočný zber registrácií a hlasovanie treba Supabase.

## 4. Ostrý režim cez Supabase (free plán)

1. Na supabase.com založ projekt.
2. **SQL Editor → New query**, vlož celý `supabase-setup.sql` a daj **Run**.
3. **Project Settings → API**: skopíruj *Project URL* a *anon public* kľúč
   do `CONFIG` v `data.js`. Anon kľúč je určený na verejný web.
4. **Authentication → URL Configuration**: do *Site URL* daj adresu webu.
5. **Authentication → SMTP**: nastav vlastný e-mailový server (napr. Resend,
   má bezplatný plán). Bez toho prihlasovacie e-maily ľuďom nebudú chodiť.
6. **Authentication → Email Templates → Magic Link**: do textu e-mailu pridaj
   riadok `Tvoj kód: {{ .Token }}`. Ľudia, ktorí majú GOSko pridané na ploche,
   sa tak prihlásia kódom (odkaz by sa im otvoril v Safari mimo appky).
   Prihlásený človek ostáva prihlásený, kým sa sám neodhlási.
7. **Admin:** otvor `#/admin`, prihlás sa svojím e-mailom a potom v SQL Editore spusti:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'tvoj@email.sk';
   ```

V admine potom schvaľuješ parky, eventy a spoty od komunity a vidíš registrácie,
odber noviniek, objednávky pop-upov a záujem o shop. Všetko sa dá stiahnuť ako CSV.

### Spoty a skateparky na mape (`#/admin/spoty`)

Admin (cez tlačidlo „Spoty na mape“ v adminovi) môže:
- **pridať spot alebo park** (názov, mesto, časť mesta, typ, štítok, popis, pin na mape, fotky),
- **upraviť** všetky informácie a posunúť pin,
- **pridať viac fotiek**, zmazať ľubovoľnú a určiť hlavnú,
- **skryť** spot z mapy (bez mazania) alebo ho **zmazať** aj s fotkami.

Typ „Skatepark“ sa ukáže medzi skateparkami (červený pin, karta s fotkami), ostatné typy ako spoty od komunity.
Naživo je zdrojom pravdy databáza (tabuľky `spots` a `spot_photos`, SQL v `supabase-spots-admin.sql`).
Zoznam `SKATEPARKS` v `data.js` je len záloha, keď je databáza nedostupná, a v ukážkovom režime. Mapa nepotrebuje žiadny API kľúč
(Leaflet + OpenStreetMap/CARTO); verejný Supabase kľúč v `data.js` je určený na zverejnenie, ochranu dáta zabezpečuje RLS.

## Stavebnica parku

Na PC: prekážku vyber klikom alebo ju myšou potiahni rovno na plochu. Položenú prekážku chytíš
a presunieš, R otočí, Delete zmaže, Ctrl+D skopíruje, Ctrl+Z/Ctrl+Y späť/znova.
Pravé tlačidlo otáča pohľad, koliesko približuje (najprv klikni do plochy). Na mobile sa prekážka
chytí podržaním prsta. Plocha má tri veľkosti a prekážky sa dajú prefarbiť.

## Kalendár eventov

Eventy od komunity a svetové/domáce skate eventy sú v Supabase v tabuľke `community_events`
(schválené sa ukážu v kalendári). Súbor `supabase-seed-events.sql` ich vloží znova, ak treba
(duplicitné sa nevložia). Ďalšie pridáš cez „Pridať event“ a schváliš v admine.
Pri evente môže byť aj posledný deň (`end_date`) a prize pool (`prize`). Vlajka sa ukáže podľa krajiny.

## Novinky a články (bez programovania)

1. Otvor `#/admin` a prihlás sa e-mailom (účet musí byť admin, postup je vyššie).
2. Klikni **+ Pridať novinku**, vyplň nadpis, pár viet, prípadne fotku a odkaz, a daj **Zverejniť**.
3. Novinka sa hneď ukáže v časti **Novinky**, na úvodke aj v bežiacom páse. Upraviť alebo zmazať ju vieš v admine.

Ďalšieho admina pridáš rovnako ako seba (SQL príkaz vyššie s jeho e-mailom).

## Video na úvodke

Nahraj krátky klip bez zvuku (10 – 20 s, MP4, do ~8 MB) do priečinka `video/` a v `data.js` vyplň
`SITE.heroVideo: 'video/hero.mp4'`. Kým je prázdne, na pozadí hrá YouTube vlog (`SITE.vlog`).

## Fotky k eventom v kalendári

V admine v časti **Fotky k eventom v kalendári** pri evente vyber fotku. Bez fotky sa ukáže grafika s názvom mesta.

## Skateparky na mape

Zoznam je v `data.js` v `SKATEPARKS`. Poloha je orientačná, presné súradnice skopíruješ z Google Maps.

## Newsletter

Odberatelia sa zbierajú v admine v sekcii **Odber noviniek**. Keď vyhlásiš
event, stiahni CSV a pošli e-mail cez svoj mail alebo nástroj ako Mailchimp
či Ecomail. Kto sa chce odhlásiť, toho zmaž v Supabase v tabuľke
`newsletter_subscribers`.

## Check-in na evente

1. Jazdec sa zaregistruje na webe a dostane QR pass (nájde ho v menu „Môj pass“).
2. Crew sa na mobile prihlási ako admin a otvorí `#/admin/scan`.
3. Namieri kameru na QR, skontroluje meno (pri U16 aj súhlas rodiča) a potvrdí príchod.
   Ide to aj bežnou kamerou mobilu: QR otvorí stránku na potvrdenie.
4. V admine pri registráciách vidíš, koľko ľudí prišlo.

Check-in potrebuje internet. Body do rebríčka sa stále zapisujú do `data.js`.

Na hlasovanie a posielanie parkov sa treba prihlásiť e-mailom (jeden človek,
jeden hlas). Registrácie, eventy a formuláre idú bez prihlásenia.

## Súkromie

- Mapa používa podklady OpenStreetMap, ktoré sú zadarmo pri uvedení zdroja (je v rohu mapy).
- Fotky spotov sú verejné hneď po nahratí na adrese, ktorú pozná len systém; na mape sa ukážu až po schválení.

- Pri U16 registrácia vyžaduje súhlas rodiča.
- Kontakty z formulárov vidí len admin, verejne sa nezobrazujú.
- Pri fotkách detí z U16 majte súhlas rodičov so zverejnením.

## Na evente: výsledky a TV

- **Zápis výsledkov:** `#/admin/vysledky`. Vyber event a kategóriu, zapíš jazdcov (alebo ich načítaj z registrácií a check-inu), vytvor pavúk a ťukaním na meno označuj víťazov. Po dohraní klikni „Uložiť výsledky do rebríčka“. Dá sa zapísať aj len poradie bez pavúka.
- **Príprava pavúka:** zoznam jazdcov sa ukladá priebežne do databázy pre každú kategóriu zvlášť (vidia ho všetci admini, nezmizne pri prepnutí kategórie). Vytvorený pavúk sa dá upraviť tlačidlom „Upraviť pavúk“: ťuknutím na dvoch jazdcov sa vymenia, vybraného jazdca vieš premenovať / nahradiť náhradníkom alebo odobrať, nového pridáš dole. Výsledky súbojov, ktorých sa zmena netýka, ostanú. „Späť na zoznam jazdcov“ vráti pavúk na zoznam.
- **Vyhlásenie o zodpovednosti:** pri evente `waiver: 'hangair'` sa v registrácii pýta súhlas (dospelý 18+ sám, za mladšieho rodič s menom). Text je v `WAIVERS` v `data.js`, stránka `#/vyhlasenie/hangair`, PDF na tlač v `assets/vyhlasenie/` (pregeneruješ `scripts/build-waiver-pdf.py`). V databáze stĺpce `waiver` a `guardian_name` (`supabase-waiver.sql`), pri check-ine sa ukáže, či je súhlas.
- **TV mód:** `#/tv/ID-eventu` (napr. `#/tv/bratislava-2`). Otvor na TV alebo notebooku v aute, klikni na ikonu celej obrazovky v pravom hornom rohu. Obrazovka sa každých 5 sekúnd sama obnoví a strieda pavúk, výsledky a rebríček. Keď v admine označíš „Teraz jazdia“, TV ukáže tento súboj veľkým písmom.
- Bez Supabase sa všetko ukladá len v jednom prehliadači, TV na inom zariadení vtedy zmeny neuvidí.

## Doplníš neskôr v data.js

- `RULES`, `FAQ`: pravidlá a časté otázky. Kým sú prázdne, stránka Pravidlá sa v menu nezobrazuje.
- `SEASON_RULES.finale`: koľko jazdcov postupuje do finále. Kým je `null`, sekcia „Cesta do finále“ sa nezobrazuje.
- `PARTNERS`: `logo`, `url`, `about` pre každého partnera.
- `RIDER_PRIVACY`: skrátené mená jazdcov na žiadosť (napr. „Marek K.“).
- `SEASONS`: po skončení sezóny `finished: true`, šampióni sa ukážu v Sieni slávy.

Ak máš Supabase už nastavený zo staršej verzie, spusti v SQL Editore len časť súboru `supabase-setup.sql` od riadku „Výsledky, pavúky, ocenenia“ po „Prístupy“, a potom nové riadky `grant` na konci.

## Prihlasovanie (Supabase Auth) – raz nastav v Supabase

Aby odkaz v prihlasovacom e-maile viedol späť na web (a nie na `localhost:3000`):

1. Supabase → **Authentication → URL Configuration**
   - **Site URL:** `https://offthewallhack.github.io/gosko/`
   - **Redirect URLs:** pridaj `https://offthewallhack.github.io/gosko/**`
2. (Voliteľné) **Authentication → Emails → Magic Link** a **Confirm signup**: do textu pridaj `{{ .Token }}`, potom príde v e-maile aj 6-miestny kód.

Po prvom prihlásení si v **Môj profil** (`#/profil`) nastav heslo, ďalej sa prihlasuješ e-mailom a heslom bez čakania na e-mail.
Kým Site URL nie je nastavená, v prihlasovacom okne je náhradná možnosť: skopírovať adresu, kam ťa odkaz hodil, a vložiť ju.

**Admin:** nový admin = jeho e-mail do tabuľky `admin_invites` (SQL: `insert into public.admin_invites (email) values ('meno@example.com');`).
Pri prvom prihlásení dostane admin práva automaticky. Ak už účet má, pridaj ho aj priamo:
`insert into public.admins (user_id) select id from auth.users where email = 'meno@example.com';`

## Event hub (`hub/`)

Samostatná stránka so skate a board eventmi doma aj vo svete: `https://offthewallhack.github.io/gosko/hub/`.
Číta rovnaké dáta ako kalendár na webe (tabuľka `community_events`) plus GOSko eventy z `data.js`.
Názov je pracovný: zmeníš ho v `hub/hub.js` (`BRAND.name`) a v `hub/index.html` (`<title>`).

## Skutočné adresy a náhľady pri zdieľaní

Web má adresy ako `/gosko/eventy`, `/gosko/event/zilina-2026`, `/gosko/jazdec/…` (staré `#/` odkazy fungujú ďalej).
Pre každý event, jazdca, článok a sekciu sa generuje statická stránka s náhľadom (nadpis, popis, fotka) pre Google, WhatsApp, Instagram.
Generuje ich `scripts/build-pages.mjs`; spúšťa sa samo cez GitHub Actions (`.github/workflows/pages.yml`) po každej zmene a každé 3 hodiny.
Pri zmene domény: uprav `SITE_URL` v skripte a `<base href>` v `index.html`.

## Navigácia na mobile

- Hore je stále pripnutá lišta s logom a skate kalendárom (aj v oblasti hodín a batérie).
- Na podstránkach je vľavo hore tlačidlo **Späť**. Keď človek prišiel rovno cez odkaz, vedie o úroveň vyššie (event → Eventy, jazdec → Rebríček, článok → Novinky).
- V appke pridanej na plochu funguje aj potiahnutie prstom od ľavého okraja = späť.
- Menu je v spodnej lište (posledná položka). Na počítači ho otvorí tlačidlo Menu vpravo hore.

## 3D doska

Grip má pastelové farby, kolieska neónové, podvozky kovové a doska 20 základných farieb. Pri každej časti je aj vlastná farba (dúhové koliesko).
Na spodok dosky si človek môže dať vlastnú fotku: web ju oreže na tvar dosky a prerobí na pixel art (hrubé, stredné alebo jemné pixely, posun výrezu).
Fotka ostáva len v telefóne toho človeka, nikam sa neposiela.

## Komunita

- **Trik mesiaca** (`/trik-tyzdna`): zadanie a fázy riadiš v admine (posielanie → výber 3 finalistov → hlasovanie → víťaz).
- **Profil jazdca:** jazdec klikne „Som to ja“, v admine ho schváliš, potom si sám doplní fotku a info. Fotku jazdca môžeš nahrať aj v admine.
- **Crew:** zoznam v `data.js` (`CREWS`). **Spot mesiaca:** `SITE.spotOfMonth` v `data.js`. **WhatsApp skupina:** `SITE.whatsapp`.
- **XP a odznaky:** počítajú sa automaticky z aktivity (check-in, triky, spoty, parky, hodnotenia).

## Ghoskate (`ghoskate/`)

Prezentačný web skate appky Ghoskate: `https://offthewallhack.github.io/gosko/ghoskate/` (neskôr `gosko.sk/ghoskate`).
Po slovensky, česky a anglicky (prepínač hore, alebo `?lang=sk|cs|en`). Texty sú v `ghoskate/i18n.js`.

- **Jeden účet pre GOSko web aj Ghoskate.** Prihlásenie je to isté (Supabase Auth, e-mail s kódom, heslo z profilu).
- **Spoločný profil:** prezývka, duch (farba), doska (loadout) a inventár (loot). Tabuľky `profiles` a `inventory`,
  SQL je v `supabase-ghoskate.sql` (na živej databáze už spustené). Katalóg lootu a skinov je v `assets/profile.js`.
- Kto si založí profil do 1. 4. 2027, dostane Founder loot (holo duch, nálepka Founder 2026, odznak Founder).
  Za prvý schválený spot príde nálepka Spot hunter.
- Spoty z Ghoskate idú do tej istej tabuľky `spots` ako mapa na webe (navyše náročnosť, Bustmeter a prekážky).
  Schvaľuješ ich v admine ako doteraz. Profily skejterov vidíš v admine v sekcii „Skejteri“ (aj CSV).
- Na GOSko webe sa doska a duch prihláseného človeka ukladajú do účtu, takže sú rovnaké na webe aj v Ghoskate.

**Pred zdieľaním odkazu:** nastav SMTP (Resend) v Supabase. Bez neho prihlasovacie e-maily chodia len tebe,
ostatní ľudia kód nedostanú. Do šablóny Magic Link pridaj `{{ .Token }}`, aby v e-maile bol aj 6-miestny kód.

**Pri prechode na gosko.sk:** okrem `<base href>` v `index.html` zmeň aj `<base href="/gosko/">` v `ghoskate/index.html` na `/`
a adresy v `og:url`, `og:image` a `canonical` v tom istom súbore.

## Rozšírenia z master-gosko

Registrácia v2 so súhlasom rodiča, GoskoPass NFT, admin cez API a hra Ghoskate na `/hra` sú v kóde, ale vypnuté prepínačmi v `data.js`.
Čo presne pribudlo a ako to zapnúť: [docs/CO-PRIDAL-PIRY.md](docs/CO-PRIDAL-PIRY.md).
