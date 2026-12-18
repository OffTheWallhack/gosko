/* =====================================================================
   GOSko: všetok obsah webu na jednom mieste.
   Upravuješ len tento súbor. Po uložení nahraj na GitHub a je to.
   ===================================================================== */

/* Supabase: kým je prázdne, web beží v ukážkovom režime
   (formuláre, parky a hlasy sa ukladajú len v prehliadači). Postup v README. */
export const CONFIG = {
  SUPABASE_URL: 'https://moxscedyreyvhkbkebmv.supabase.co',
  // Verejný (publishable) kľúč, je určený na web. Tajný kľúč (sb_secret_…) sem nikdy nepatrí.
  SUPABASE_ANON_KEY: 'sb_publishable_xxQm6zYj66nQ32z4Qi4lJA_DyQrOY5T',
  // Prihlásenie: 'magic' = odkaz alebo kód z e-mailu (+ voliteľne heslo, ako doteraz), 'password' = e-mail a heslo aj s novým účtom.
  LOGIN_MODE: 'magic',
  /* Rozšírenia z master-gosko (popis a postup zapnutia: docs/CO-PRIDAL-PIRY.md).
     BACKEND_V2: registrácia v2 so súhlasom rodiča, QR pass zo servera, check-in a výsledky cez API, GoskoPass NFT.
     Zapni až keď sú v databáze migrácie supabase/migrations a beží API (Vercel). false = web beží presne ako doteraz. */
  BACKEND_V2: false,
  // Adresa API pri BACKEND_V2 (napr. https://gosko-master.vercel.app). Prázdne = ten istý web.
  API_BASE: '',
  // Cloudflare Turnstile pri registrácii v2, verejný site key (secret je len na serveri). Prázdne = bez overenia.
  TURNSTILE_SITE_KEY: '',
  // Adresa kontraktu GoskoPass na Base (verejná). Prázdne = pri výsledkoch sa nezobrazí odkaz na NFT.
  NFT_CONTRACT_ADDRESS: '',
  // Hra Ghoskate na /hra: 'demo' = stránka „Pripravujeme“ (odkaz v hornej lište), 'live' = plná hra (treba migrácie 010–019), 'off' = bez hry.
  GAME: 'demo',
};

export const SITE = {
  instagram: 'gosko.sk',
  email: 'rdurica1995@gmail.com',   // kontaktný e-mail (neskôr info@gosko.sk)
  /* Kontakty na organizátorov (zobrazia sa na stránkach Pre partnerov, Kto sme, Pre rodičov a v media kite). */
  contacts: [
    { name: 'Robert Ďurica', phone: '+421 908 109 541', email: 'rdurica1995@gmail.com' },
    { name: 'Radoslav Pirožek', phone: '+421 948 040 396', email: 'rado.pirozek@gmail.com' },
    { name: 'Jakub Sluka', phone: '+421 917 900 268', email: 'jakub.slukaj@gmail.com' },
  ],
  videoUrl: 'https://youtu.be/h_ZyZHSvmL4',   // odkaz na video (tlačidlo „Pozrieť video“ pri GOSko 3)
  season: 2026,
  photoCredit: '',      // autor fotiek, zobrazí sa pod galériou
  /* Video na pozadí úvodky. Krátky klip bez zvuku (10 – 20 s, MP4, ideálne do 8 MB), nahraj ho do priečinka video/.
     Kým je prázdne, pozadie úvodky hrá YouTube vlog nižšie (bez zvuku). */
  heroVideo: 'video/hero.mp4',
  heroPoster: 'img/hero-poster.jpg',
  vlog: 'h_ZyZHSvmL4',  // YouTube ID vlogu z eventov
  whatsapp: '',         // odkaz na WhatsApp skupinu (komunitu), napr. 'https://chat.whatsapp.com/xxxx' (kým je prázdne, ukáže sa „čoskoro“)
  spotOfMonth: 'Skatepark Liptovský Mikuláš',   // spot mesiaca = presný názov parku zo SKATEPARKS
  spotOfMonthNote: 'Nový betónový park pod Tatrami. Hladký povrch, poriadne lajny a pokoj od davov. Ak ste tam ešte neboli, je čas.',
};

/* Bodovanie do rebríčka podľa umiestnenia. Body sa rátajú len za Game of Skate. */
export const POINTS = [
  { upTo: 1, points: 100 },
  { upTo: 2, points: 80 },
  { upTo: 4, points: 60 },
  { upTo: 8, points: 40 },
  { upTo: 16, points: 20 },
  { upTo: Infinity, points: 5 },   // účasť
];
/* Miesto, ktoré v databáze (event_results.place) znamená „len účasť“: jazdec dostane body za účasť, na webe nemá poradie. */
export const PARTICIPATION_PLACE = 99;
/* Body za ocenenia (rátajú sa jazdcovi do sezóny, v rebríčku sú ako vlastná kategória). */
export const AWARD_POINTS = { 'Best Trick': 20 };

export const CATEGORIES = [
  { id: 'open', name: 'Open', note: 'nad 16 rokov' },
  { id: 'u16', name: 'U16', note: 'do 16 rokov' },
  { id: 'women', name: 'Babská kategória', note: '' },
];

/* Eventy. results: poradie mien = umiestnenie (1., 2., 3., ...).
   Voliteľne: endDate: '2026-06-28' (posledný deň viacdňového eventu), prize: '500 € + ceny' (prize pool v kalendári).
   Pre „svet eventu“: videos: ['YouTubeID', …] (ďalšie videá), socials: [{ url: 'https://www.instagram.com/p/…', label: 'Reel z finále', from: 'Instagram' }, …]
   (príspevky ľudí zo sociálnych sietí). Články k eventu priradíš v admine pri novinke (políčko „Patrí k eventu“).
   sticker: 'band' | 'round' | 'next'. status: 'done' | 'next'. */
export const EVENTS = [
  {
    id: 'bratislava-2026-05',
    name: 'GOSko 1 Bratislava',
    city: 'Bratislava',
    date: '2026-05-31',
    place: 'Skatepark Rača, Tbiliská',
    status: 'done',
    season: 2026,
    sticker: 'band',
    stickerDate: '31.05.2026',
    about: 'Prvé GOSko. Game of S.K.A.T.E. o vecné ceny, DJ a Red Bull Sugga, potom afterparty v Bufete pri Amfíku.',
    results: {
      open: ['Sebastian Kozmann', 'Tomáš Čekovský', 'Lukáš Ďuraj'],
      u16: ['Marek Kupkovič', 'Andrej Jaško', 'Tomáš Matel'],
      women: ['Júlia Dubovská'],
    },
    awards: [{ name: 'Best Trick', rider: 'Ján Horvath' }],
    partners: ['redbull', '3style', 'newspirit', 'tysomaru', 'studnica'],
    video: { youtubeId: 'h_ZyZHSvmL4' },
    lat: null, lng: null,   // presná poloha na mape, napr. lat: 48.2, lng: 17.1 (doplň)
    photos: [
      { src: 'img/ba-trick-3.webp', alt: 'Kickflip pod slnečníkom Red Bull' },
      { src: 'img/ba-podium.webp', alt: 'Stupne víťazov kategórie Open' },
      { src: 'img/ba-trick-2.webp', alt: 'Jazdkyňa vo vzduchu nad doskou' },
      { src: 'img/ba-trick-4.webp', alt: 'Trik pred autom Red Bull Sugga' },
      { src: 'img/ba-trick-1.webp', alt: 'Trik na rovine, v pozadí jazdkyňa' },
      { src: 'img/ba-trick-5.webp', alt: 'Jazdec v šiltovke počas triku' },
      { src: 'img/ba-fistbump.webp', alt: 'Dvaja jazdci si ťukajú päsťami' },
      { src: 'img/ba-prize-1.webp', alt: 'Odovzdávanie cien s mikrofónom' },
      { src: 'img/ba-prize-2.webp', alt: 'Víťaz s cenami a vyplazeným jazykom' },
      { src: 'img/ba-prize-3.webp', alt: 'Gratulácia pri odovzdávaní tašky s cenami' },
      { src: 'img/ba-deck.webp', alt: 'Jazdec s kreslenou doskou pred bannerom Newspirit' },
      { src: 'img/ba-boards.webp', alt: 'Jazdec s dvoma doskami' },
      { src: 'img/ba-mc.webp', alt: 'Moderátori s mikrofónom' },
    ],
  },
  {
    id: 'zilina-2026',
    name: 'GOSko 2 Žilina',
    city: 'Žilina',
    date: '2026-06-27',
    place: 'Skatepark Solinky (Shred Fest)',
    status: 'done',
    season: 2026,
    sticker: 'round',
    stickerDate: '27.06.2026',
    lat: null, lng: null,
    about: 'Druhé GOSko, tentoraz ako súčasť festivalu Shred Fest v žilinskom skateparku Solinky.',
    results: {
      open: ['Marián Holík', 'Jakub Sluka', 'Dominik Hreus'],
    },
    awards: [],
    partners: [],
    photos: [],
  },
  {
    id: 'bratislava-2',
    name: 'GOSko 3',
    city: 'Bratislava',
    date: '2026-12-05',
    place: 'HANGAIR Bratislava',
    status: 'done',
    season: 2026,
    sticker: 'band',
    stickerDate: '05.12.2026',
    lat: null, lng: null,   // súradnice HANGAIRu doplň z Google Maps (zatiaľ nie sú overené)
    about: 'Tretie GOSko sme odjazdili indoor v HANGAIR Bratislava, v sobotu 5. 12. 2026. Game of S.K.A.T.E. v kategóriách Open, U16 a Babská, plus Best Trick. Bol to pilot sezóny 2026/27 a štart všetkého, čo príde v roku 2027.',
    waiver: 'hangair',   // pri registrácii treba súhlas s vyhlásením HANGAIRu (WAIVERS nižšie)
    /* harmonogram dňa: ukáže sa na stránke eventu aj pri registrácii (po evente môže ostať) */
    schedule: [
      { time: '11:00 – 12:00', what: 'Registrácia na mieste' },
      { time: '12:00 – 14:00', what: 'U16 a Babská kategória' },
      { time: '14:00 – do konca', what: 'Open (dospelí)' },
    ],
    videoUrl: 'https://youtu.be/h_ZyZHSvmL4',
    album: 'https://photos.app.goo.gl/EHLAororYtoDYuYGA',   // fotoalbum z eventu (Google Fotky)
    results: {},   // výsledky sú v databáze (pavúky v admine)
    awards: [],
    partners: ['redbull', 'lifeisporno', 'hangair', 'newspirit', 'tysomaru', 'premiumbrands', 'freak'],
    /* fotky z Google albumu (zdieľané odkazy priamo z Google Fotiek) */
    photos: [
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczNEnksDEYwsfGnGCsOJv36PpoMmRe3ai2hx0MJ69JMtXZZUGCXma3juVz3YBouv4jGY2QXqeSY4bwQodwiyCfh_L5oGMSEgPj-lm3C1jRRSAp0Q_c8m=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 1' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczMb5BycJXT27WLueG-aVKxj2C3rmblECAYHyNEC2Afq91LaaXw_CJKzw10GNDw4soFAq2Zo9IFmTpFgG178SZRCJ2xxPp7uLZfDGHBJ8H6KcfK-1okV=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 2' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczOKZQslxZQrvhyQTa0oYUVH3GtUYOOwHinvTc-pkXKJsUwFiC0ny4aPY2KYb2lZQkjmn9Bq41pCxPleqJnhVIWM_Bztd5a6QYK9rpyFwb60_0QY93R6=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 3' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczNilGcGhzDRMQ_CquRhVqU2xkgpsN8vFiPrqFGIiEussYWYB0r87tpEUKjMXV8tLVw_AuphjHlPxxU6v3xukC0YQMEdHchbUq7V0z89X_tA5sWk-aOp=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 4' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczMsWK3G5zjS_ojHgnuMBHXzn8nIziAOskb4kAKNwxZcgDYGj0qKFFVrUBiuyikCW4dbRALmz1gvVecmiLy5hUR38dLckh8lhFboDkf76D02sIkU-2Cb=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 5' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczOSnRIIypiYzkKs8q9AHJPyP480b8L3RC6QuppxPqkckC9jf1iAJMRQUpuWjWtVAq2jvs_f0g-b8bgrZDCLslaqGKJfPITlqPb1GB6uPwf4fjJHU4rm=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 6' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczMzAL7Vh8-1pHr48vpy_SZddNwWrmGviZGqftINYFSQX7PpEe1m4r_5NinMKGAljjwfhg1la3SZ_uJcPUmcvXWxDzq5RDq-fotmRrJFpg2ZY60vxZos=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 7' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczOrNen35qJyJIpdkmMsClKhAifVv0MZBWIZ_gEoh16yeJ7_RHTzMaa15RkCR8FPfTBFAgPORwxbl-FZfgNn7QFhFxAeWlhyyTytdQRCp3Yogcnd5gcN=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 8' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczNsnUquBjRuIeOFLS1b7zxOXqmySd3pLg2Lh_ePtmA_CLsuGUshjucaazjpXqNivuyh1fDy7AALBRACq6qVfQTSn8LbmLtlrK7j3l04BWaJgikrsdB7=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 9' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczOQJNS_DkNigKT9qi6tHR9L3ti0VFp32fSyr5yp_VlgyYUQelTbFLjOVye6MTUHwp-uIw0AhxWu8HvHNJENCoJqbkSwi66UNxrWaPHCMCd2ODcOWcE_=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 10' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczMlsG8J5UOT-f7xKbyjSsix5G14lvUAt4eXEqAn97ucFbAs4anXdeEBK8QuZ9btNEKdIfYLfVMjwnesl-6t84FfuJV-RthmcwnhBo3BTwjsI5nS5Thf=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 11' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczMJcCI-t-OToaxPPpn-2v7EMkeboZygTume6AGIHHp7VqF9zjUoTuTkLsBlGwGNlAIm8P_-2x1MHwFEs9nzbn6qpIHvzYsYBM92e7SvxySPg6fDsA17=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 12' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczPwgQl5F8c_CLrVKJKsE9gxBU3JyI3XdZFpUexDGM5R5KR0q1I3ANgzBc_wKJUQizy0Wb6nTwrB05lYeQe8jDaivrK8kdtN9c2TuwGeHgBT-PkdUvIX=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 13' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczNTM22B7fbp-vzoXxyvJPK_H95o5u1KCBCM4QONYtMVl7GLacXo6mdfPrRzOoSvde0Wkg-1x1GwPk76zrQ9jLq1vVC3f2YIENwX8rJAR-C38FNTIaj_=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 14' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczNW-GCiJBXkA-8aDQPvDHLX5M9QcDs8J2C7kBzGJOyUyB_BAad4jdYd7ja5GsfaF5cQDHp_UrLm4cz8MyH0dRdTJaW7Zd0qzwFvj3aMMnTRbg6HzLjK=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 15' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczMfKh7FyOF3qmvKiHGTrSv6tfHFfJ3HtMFBkejs0RF1f05DFzslF4eqZhrmt368EVM9ktGFVBd9BzT6TDAeAopQQAF5UbmjSYZRwkV6JoP1pfv2a2Lf=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 16' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczMzsp2GwY4TWChBRkUiQFkcPW67I5MSPPw0IQfxuYQzhwTDTpyjXLSw2HeNQkxFccgoKECMYoW8gxnwrnV0VEm7bue59JC8E7nwJc1cr4EucDtkQ_Ny=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 17' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczMzB_nYBEUhj4_U6ffyy3rUeGCZMCa7p7aO-3vXs5PGMSgHmUcmoWkCLZeAxAci_s_FsieLGOwEKfEq6XL43yRP-45cVhemwsjVs2swsGs1oF6it8zP=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 18' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczNKtPCgAzu5rkAGfPny8Ag-PL6dghhMDxEbZpR3e-rXoTLyCDlk-bqBwDthG9s_bNmULBjfpvMAWPYs_7sDaFuzKlyGa2O8Y2nDSGvvw4opWl52NIe_=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 19' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczM_E3J09WLxmuCKBO1pLbLeeJ_Jag5otvCgIhtrfDJu-G7kFq-AtvwmcU-Vo844LHeN4QN9lt-4M0KKAwmQPkXNVIefur0WJZEbsHUgLG8CwrJ5DPJT=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 20' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczM_PIeSV4ydABY2VNhcVELW7AFN1wK8dMPxg0J2s9yvJdeEnPEzcWPZPsDggzTNt6ICeDzKaPsv72IkazMg_n2jBjRlxTFCrC0ZEbSvsnlxHaRe3YGv=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 21' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczPtc8m88qAzsLh-9roaW4si-UlQkhRISd0ITRcnNnneAcqTXByd8Z7akQuLIkxzRG7hNPJEmHe87dkV88z5EgVzcrp5owIoMbcKfC4SnRXzYqaXIWNH=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 22' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczMmqZPSLC7Ul8_iaquBlB85O95PdKaZD01Qt_xxmaEfh_-NtPldSVtYHmHztJ9SVwkdl_06sc6dn5ijy06yHhUJeNu_6Z3rdxy_1q60smR7y_KNRRtK=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 23' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczMdgBMLyHUjCUtu4l67dlpclR4_g2dpv2Qi0tjuOKwyJsuo0S2E0LmzEC32KS-5XH_pCV4thd2t7vFxJVhonJiLy6CF57o-wkaFLM28wEncLA4aE1eT=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 24' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczOLERR8vlRn9m8Uu8wI5rTErECNtN8_Y_evnOSu8h8bLuGeL-Vdb-niUwrEPRUpl0SivZI87CXw9zCqrB_dejWmPspARDdZOqF3zEaaVM3bbcqIgpLF=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 25' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczNivN6BfsfzTy3AwEOhVF84UzGq2ziKqM0CKwEtgm4yxEd2K6XS0JveDUWIN0GIRXd1xK03qZ6wypmTy-yNG5yWD2XSfIJe6IQo34XaRlt-N0gwTy9C=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 26' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczNJUIkX8zWiAqbo5vVx7cPwHXwALaS_PUYAilsQYlameTa1PHDOe71aDfNSPO6SQUIPEdoruc2UqxRmzuJeAEq1lzFNmgU7wmnBKbVjB80_1zxE1PUw=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 27' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczONymO5ofP_Gmf30UJKOG85o8rUmN11zWGzoLQllFiqeFVqNnsKCLh6qs27pIBmOLQL1GoJNt2J6vYhcWMIAfCvfXipNpQChPHVAPKDQEq_5tVp66Mk=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 28' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczMGxDil4NqaOE94Sm1o-N_Zhnfb-blzg1KkADbg_vfOt8r4yzb9P5cEJQQHlHT32ooWcmO_nmqFezFYlslQXJtI_yLvXdoEaH6UT8VUTy_7cp4PUhmh=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 29' },
      { src: 'https://lh3.googleusercontent.com/pw/AP1GczNPcmYZzFub0IXATmcVlIpuv3hhU-qLCoDbzIhwZJWVa0ADGWAHwaigTOYSOfgPl3HnaZngadxvbfR3M4U4718AKbkFXcTn2glst1Z50ry-35KMRf3u=w1600', alt: 'GOSko 3 v HANGAIR Bratislava, fotka 30' },
    ],
  },
];

/* Vyhlásenia o právnej zodpovednosti, ktoré treba odsúhlasiť pri registrácii na event (pole waiver pri evente).
   Text je prepísaný z papierového tlačiva prevádzkovateľa priestoru. PDF na tlač sú v assets/vyhlasenie/. */
export const WAIVERS = {
  hangair: {
    title: 'Vyhlásenie o právnej zodpovednosti pri ujme na zdraví',
    owner: 'Hangair s.r.o.',
    footer: 'Hangair s.r.o., Pri starom letisku 3b, Vajnory, 831 07 Bratislava, IČO: 50788221 · Tel.: +421 903 408 371 · info@hangair.sk · www.hangair.sk',
    pdf: { adult: 'assets/vyhlasenie/hangair-vyhlasenie-dospely.pdf', guardian: 'assets/vyhlasenie/hangair-vyhlasenie-zakonny-zastupca.pdf' },
    text: [
      'Svojím podpisom na tomto dokumente beriem na vedomie, že účasť mojej osoby na športových aktivitách v rámci športového areálu **Hangair**, prevádzkovaného spoločnosťou Hangair s. r. o., so sídlom Pri Starom letisku 3/B, 831 07 Bratislava, IČO: 50788221, zapísaná v Obchodnom registri Okresného súdu Bratislava I, oddiel: Sro, vložka č. 118405/B, (ďalej len ako "**Areál**") je spojená s rizikom úrazu.',
      'Vzhľadom na charakter športových aktivít uskutočňovaných v Areáli, pri ktorých je riziko zranenia vyhlasujem, že pri ich vykonávaní budem používať zdravý úsudok a vynaložím maximálne úsilie v rámci svojich fyzických a psychických možností a schopností na zamedzenie vzniku zranenia mojej osoby alebo iných zúčastnených. V prípade, že zistím ohrozenie svojho zdravia alebo života, alebo zdravia a života iných zúčastnených, okamžite preruším činnosť a toto zistenie nahlásim najbližšiemu členovi personálu Areálu. Beriem na vedomie všetky riziká jednotlivých športovísk, či možné zranenia známe či neznáme. Zároveň prehlasujem, že budem vykonávať činnosť v rámci pravidiel fair play.',
      'Som si vedomý/á svojho zdravotného stavu a beriem na seba plnú zodpovednosť za prípadné zranenia, ako napríklad podvrtnutie, či vykĺbenie končatín, zlomeniny, odreniny, a iné úrazy vrátane psychických následkov.',
      'Svojím podpisom na tomto dokumente zároveň potvrdzujem, že mám viac ako 18 rokov, netrpím žiadnou chorobou, neutrpel/a som žiaden úraz a ani nie som postihnutý/á na žiadnu duševnú alebo inú poruchu, ktoré by mohli nejakým spôsobom obmedziť moju spôsobilosť na športové aktivity v Areáli. Svojim podpisom potvrdzujem, že som dostatočne a primerane fyzicky zdatný/á na predmetnú športovú činnosť.',
      'Svojím podpisom potvrdzujem, že mám riadne uzatvorené zdravotné poistenie v prípade akéhokoľvek úrazu mojej osoby privodeného v súvislosti so športovaním v Areáli.',
    ],
    privacy: '**Spoločnosť Hangair s.r.o. spracúva osobné údaje v súlade s platnými právnymi predpismi na ochranu osobných údajov. Svojím podpisom potvrdzujem, že som sa s nimi oboznámil.** (Pravidlá ochrany osobných údajov spoločnosti Hangair s.r.o. sa nachádzajú aj na webovej stránke hangair.sk v trvalo dostupnej forme v sekcii Na stiahnutie, pri vstupe do priestorov haly a v tlačenej verzii priamo v hale.)',
    declaration: 'TOTO VYHLÁSENIE O PRÁVNEJ ZODPOVEDNOSTI PRI UJME NA ZDRAVÍ A VYUŽITÍ AUTORSKÝCH PRÁV SOM SI RIADNE PREČÍTAL/A A ROZUMIEM VŠETKÝM JEHO ČASTIAM. SVOJ PODPIS NA TOMTO DOKUMENTE SOM VYKONAL/A SLOBODNE A VÁŽNE, BEZ AKÉHOKOĽVEK NÁTLAKU.',
    guardian: 'Ja, dolupodpísaný zákonný zástupca, čestne prehlasujem, že ako zákonný zástupca mladistvého som si vedomý/á možného zdravotného rizika a beriem na vedomie všetky možné okolnosti súvisiace s účasťou uvedeného mladistvého na športovaní v rámci Areálu. Oboznámil/a som sa s textom vyhlásenia uvedeným vyššie a týmto podpisom dávam súhlas, aby sa mladistvý tejto aktivity mohol zúčastniť. Možné riziko zranenia beriem na svoju zodpovednosť.',
    fields: ['Meno a priezvisko', 'Dátum narodenia', 'Adresa trvalého pobytu', 'Telefón', 'Email', 'Kontakt na inú osobu v prípade núdze'],
  },
};

/* Partneri. Voliteľné polia (doplníš, až keď ich máš od partnera, nič si nevymýšľame):
     logo:  'img/partners/redbull.svg'   (SVG alebo PNG na priehľadnom pozadí)
     url:   'https://…'                   (web partnera)
     about: 'Krátky text o partnerovi'    (keď je vyplnený, partner dostane vlastnú stránku)
   Kým polia chýbajú, partner sa ukáže len ako text s odkazom na Instagram. */
export const PARTNERS = {
  redbull: { name: 'Red Bull', instagram: 'redbullsk' },
  /* partneri z GOSka 3 (HANGAIR Bratislava, 5. 12. 2026) – Instagram doplň, keď ho budeme mať potvrdený */
  lifeisporno: { name: 'Life is Porno' },
  hangair: { name: 'HANGAIR', url: 'https://www.hangair.sk' },
  premiumbrands: { name: 'Premium Brands' },
  freak: { name: 'FREAK' },
  /* partneri z GOSka 1 */
  '3style': { name: '3Style Academy', instagram: '3styleacademy.eu' },
  newspirit: { name: 'Newspirit', instagram: 'newspirit.sk' },
  tysomaru: { name: 'Ty Somaru', instagram: 'ty_somaru' },
  studnica: { name: 'Studnica hypotéz', instagram: 'studnicahypotez' },
};

/* Stránka pre partnerov */
export const FACTS = [
  { num: '3', label: 'odjazdené eventy: Bratislava 31. 5., Žilina 27. 6. a HANGAIR Bratislava 5. 12. 2026' },
  { num: '19 000+', label: 'zobrazení na Instagrame (5 príspevkov)' },
  { num: '6 826', label: 'zobrazení plagátu GOSko Bratislava' },
  { num: '9', label: 'partnerov a spolupracovníkov, od Red Bullu po HANGAIR' },
  { num: '1 811', label: 'účtov oslovil jeden spoločný post s výsledkami' },
];

/* Plán sezóny (verejná verzia bez presných miest na rok 2027) */
export const PLAN = [
  { when: '5. 12. 2026', title: 'Pilot', place: 'HANGAIR Bratislava', note: 'GOSko 3 · odjazdené', dark: true },
  { when: '2027', title: 'Stop 1', place: 'krajské mesto' },
  { when: '2027', title: 'Stop 2', place: 'krajské mesto' },
  { when: '2027', title: 'Stop 3', place: 'krajské mesto' },
  { when: '2027', title: 'Finále', place: 'Bratislava', red: true },
];
/* Balíčky bez cien. Cena na vyžiadanie. */
export const PACKAGES = [
  { name: 'Presenting partner', text: 'Celá séria nesie tvoje meno.',
    gets: ['Názov „GOSko presented by…“ na rankingu, webe aj vo videách', 'Vlastná aktivácia na každom evente', 'Exkluzivita v tvojej kategórii'] },
  { name: 'Partner kategórie', text: 'Tvoja značka pri konkrétnej časti programu.',
    gets: ['Vlastná kategória alebo cena, napr. Junior alebo Best Trick', 'Logo v obsahu, ktorý z nej vznikne', 'Aktivácia na mieste'] },
  { name: 'Partner pilotu', text: 'Pilot v Bratislave (GOSko 3, 5. 12. 2026), štart celej sezóny.',
    gets: ['Partner pilotného eventu', 'Uvedenie na webe a sieťach', 'Priestor na stánok'] },
  { name: 'Lokálny partner', text: 'Jedna zastávka v tvojom meste alebo priestore.',
    gets: ['Partner konkrétneho eventu', 'Priestor, povolenia alebo vecné plnenie', 'Uvedenie na webe a v komunikácii eventu'] },
];

/* Shop: zatiaľ len ukážka, zbiera záujem. */
export const PRODUCTS = [
  { id: 'sticker', name: 'Nálepka GOSko', img: 'img/sticker.webp', note: 'Presne tá, čo visí po meste.', sizes: [] },
  { id: 'tee', name: 'Tričko GOSko', mock: 'tee', note: 'Tričko s logom GOSko.', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'hoodie', name: 'Mikina GOSko', mock: 'hoodie', note: 'Mikina s logom GOSko.', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'deck', name: 'Doska GOSko', mock: 'deck', note: 'Doska s logom GOSko.', sizes: ['8.0"', '8.25"', '8.5"'] },
];

/* =====================================================================
   SEZÓNY, PRAVIDLÁ, FAQ, SÚKROMIE
   ===================================================================== */

/* Sezóny. Keď sezóna skončí, daj finished: true a jej šampióni sa ukážu v Sieni slávy.
   Pri novej sezóne zmeň SITE.season hore a pridaj riadok sem. */
export const SEASONS = {
  2026: { finished: false },
};

/* Pravidlá sezóny a cesta do finále. Kým je finale: null, sekcia „Cesta do finále“ sa nezobrazuje.
   Vyplň, až keď pravidlá naozaj platia:
     finale: { slots: 16, eventsLeft: 1, name: 'Finále' }
       slots      = koľko jazdcov z rebríčka postupuje do finále
       eventsLeft = koľko bodovaných eventov ešte zostáva pred finále (nechaj prázdne, spočíta sa z eventov „ďalší stop“)
     countBest: 2   = do rebríčka sa rátajú len N najlepších výsledkov jazdca (null = rátajú sa všetky) */
export const SEASON_RULES = {
  finale: null,
  countBest: null,
};

/* Pravidlá a FAQ. Kým sú prázdne, stránka Pravidlá sa v menu nezobrazuje.
   RULES: [{ title: 'Ako sa hrá', text: 'Text. Prázdny riadok = nový odstavec.', draft?: true }]
   FAQ:   [{ q: 'Otázka?', a: 'Odpoveď.' }]
   Pošli mi ich a doplním ich presne tak, ako ich napíšeš. */
export const RULES = [
  { title: 'Hlavná súťaž: Game of S.K.A.T.E.', text: 'Jazdí sa na rovnej ploche, teda flatground. Nie všetky triky na zemi sú však povolené.\n\nŽiadne dotyky zeme rukami ani nohami. To znamená žiadne triky s nohou položenou na zemi, žiadne opieranie sa o ruku, žiadne skákanie bez dosky a žiadne chytanie dosky rukami.\n\nŽiadne manuály.\n\nŽiadne šúchanie ani šmýkanie trikov po zemi, ak tvoj súper urobil čistý pop.' },
  { title: 'Ako prebieha súboj', text: 'Jazdec zadá trik, súper ho musí zopakovať. Kto nezopakuje, dostane písmeno. Kto prvý vyskladá S.K.A.T.E., vypadáva.\n\nJazdec s posledným písmenom má na splnenie triku dva pokusy.\n\nPri útočnom dotyku nohy o zem máš jeden opravný pokus.\n\nPri obrannom dotyku nohy o zem je väčšia tolerancia na chybu. O všetkom rozhoduje rozhodca.\n\nDržme sa čestného súboja a čistého štýlu. Žiadne výhovorky, žiadne zbytočné drámy. Na konci môže byť len jeden víťaz.' },
  { title: 'Kategórie', text: 'Open (nad 16 rokov), U16 (do 16 rokov) a Babská kategória. Najlepší trik dňa dostane ocenenie Best Trick.\n\nJazdci do 16 rokov sa registrujú so súhlasom rodiča.' },
  { title: 'Bonus: Mimo zem (prekážkový súboj)', text: 'Po semifinále hlavného programu otvárame dobrovoľnú kategóriu pre všetkých, ktorí chcú ukázať, čo vedia na prekážkach. Prihlásiť sa môžeš priamo na mieste u organizátorov.\n\nVšetky triky sú povolené. Organizátori vyberú päť prekážok a diváci hlasovaním vyberú dve, na ktorých sa súťaží. Každé kolo si jazdec vyberie, na ktorej z nich zadá trik.\n\nPlatí rovnaký princíp: jeden jazdec zadá trik, druhý ho musí zopakovať. Po troch neúspešných pokusoch sa dá prekážka vymeniť, opäť ju vyberajú diváci.\n\nNajlepšie triky postupujú a vyberie sa Best Trick na prekážke.' },
  { title: 'Body do rebríčka', text: 'Za umiestnenie v Game of S.K.A.T.E.: 1. miesto 100 b., 2. miesto 80 b., 3. – 4. miesto 60 b., 5. – 8. miesto 40 b., 9. – 16. miesto 20 b., účasť 5 b. Ocenenie Best Trick je za 20 b.\n\nPri rovnakom počte bodov je vyššie Open, potom U16 a Babská kategória a skorší event má prednosť.' },
];
export const FAQ = [
  { q: 'Koľko stojí štartovné?', a: 'Nič. GOSko je bez vstupného aj bez štartovného, ceny dodávajú partneri.' },
  { q: 'Ako sa prihlásim?', a: 'Na stránke eventu klikni na „Chcem jazdiť“ a vyplň krátky formulár. Dostaneš QR pass, ktorý na mieste ukážeš pri check-ine. Prihlásiť sa dá aj priamo na mieste, kým je voľná kapacita.' },
  { q: 'Môžem jazdiť, ak mám menej ako 16 rokov?', a: 'Áno, v kategórii U16. Pri registrácii treba súhlas rodiča alebo zákonného zástupcu. Viac na stránke Pre rodičov.' },
  { q: 'Aké triky sú povolené?', a: 'Jazdí sa na rovnej ploche (flatground). Bez dotyku zeme rukami či nohou, bez manuálov a bez chytania dosky. Presné pravidlá sú vyššie.' },
  { q: 'Čo si mám priniesť?', a: 'Dosku, prilbu (pri U16 povinná) a dobrú náladu. Pitie a hudbu zabezpečíme.' },
  { q: 'Ako fungujú body a rebríček?', a: 'Za každé umiestnenie dostaneš body do sezónneho rebríčka. Najlepší jazdci sezóny postupujú do finále v Bratislave.' },
  { q: 'Môžem prísť len pozerať?', a: 'Jasné. Vstup je voľný pre všetkých, diváci hlasujú v bonusovej kategórii a na konci je afterparty.' },
  { q: 'Kde nájdem fotky a výsledky?', a: 'Na stránke každého eventu a v rebríčku. Novinky dávame aj na Instagram @gosko.sk.' },
  { q: 'Chcem GOSko u nás alebo byť partner. Komu napíšem?', a: 'Na stránke Pre partnerov je formulár „Zavolaj si GOSko“, alebo napíš na rdurica1995@gmail.com.' },
];

/* Známe skateparky na mape. Poloha je orientačná: ak pin nesedí, v Google Maps podrž prst na
   presnom mieste, skopíruj súradnice a prepíš lat a lng. Navigácia hľadá park podľa názvu a mesta. */
/* Fotky, video a text k eventom iných organizátorov z kalendára (community_events v Supabase).
   Kľúč = id eventu z databázy. Event s týmto záznamom dostane vlastnú stránku /kalendar/<id>. */
export const EVENT_MEDIA = {
  '3473b315-274b-4190-a3e8-9f37cab0f274': {
    title: 'Otvorenie skateparku v Liptovskom Mikuláši',
    date: '2026-10-17', city: 'Liptovský Mikuláš', place: 'Skatepark Liptovský Mikuláš', country: 'Slovensko',
    photos: [
      { src: 'img/ev/lm-2026/park.webp', alt: 'Skatepark Liptovský Mikuláš plný ľudí' },
      { src: 'img/ev/lm-2026/dav.webp', alt: 'Ľudia pri otvorení skateparku' },
      { src: 'img/ev/lm-2026/rampa.webp', alt: 'Pri rampe s Red Bull dáždnikom' },
      { src: 'img/ev/lm-2026/auto.webp', alt: 'Red Bull event auto' },
      { src: 'img/ev/lm-2026/afterka-1.webp', alt: 'Afterka na minirampe' },
      { src: 'img/ev/lm-2026/afterka-2.webp', alt: 'Afterka na minirampe' },
      { src: 'img/ev/lm-2026/afterka-3.webp', alt: 'Afterka na minirampe' },
      { src: 'img/ev/lm-2026/afterka-4.webp', alt: 'Afterka na minirampe' },
    ],
  },
};

export const SKATEPARKS = [
  { name: 'Skatepark Janka Kráľa (pod Mostom SNP)', city: 'Bratislava', area: 'Petržalka', lat: 48.1371, lng: 17.1050, about: 'Jeden z najväčších skateparkov na Slovensku, 1 350 m² pod mostom, svieti aj večer.', tag: 'betón',
    photo: 'img/parks/pod-ufom-1.webp', photoPos: '50% 30%', photos: [{ src: 'img/parks/pod-ufom-2.webp', alt: 'Skatepark pod Mostom SNP zhora, ľudia na farebnom betóne' }, { src: 'img/parks/pod-ufom-3.webp', alt: 'Skejter vo vzduchu pod Mostom SNP' }] },
  { name: 'Skatepark Rača (Urbanpark Tbiliská)', city: 'Bratislava', area: 'Rača', lat: 48.2049, lng: 17.1516, about: 'Domovský park prvého GOSka (31. 5. 2026).', tag: 'GOSko',
    photo: 'img/gosko1/flip-santacruz-l.webp', photoPos: '50% 12%', photos: [{ src: 'img/gosko1/flip-santacruz-l.webp', alt: 'Skok v skateparku Rača na GOSku 1' }, { src: 'img/gosko1/flip-bollard-l.webp', alt: 'Flip cez stĺpik v Rači' }, { src: 'img/gosko1/crowd-low-l.webp', alt: 'Skejteri v parku Rača' }] },
  { name: 'Hangair', city: 'Bratislava', area: 'Vajnory', lat: 48.2045, lng: 17.1890, about: 'Akadémia akčných športov. Vnútorný park s minirampou a vonkajší betónový park. Tu bude GOSko 3 (5. 12. 2026).', tag: 'GOSko' },
  { name: 'Skatepark Solinky', city: 'Žilina', area: 'Solinky', lat: 49.2160, lng: 18.7650, about: 'Tu bolo druhé GOSko na Shred Feste (27. 6. 2026).', tag: 'GOSko' },
  { name: 'Skatepark Liptovský Mikuláš', city: 'Liptovský Mikuláš', area: '', lat: 49.0832, lng: 19.6131, about: 'Nový betónový park (860 m²), otvorený v októbri 2026.', tag: 'betón', photo: 'img/parks/liptovsky-mikulas-1.webp', photosFrom: '3473b315-274b-4190-a3e8-9f37cab0f274', photos: [{ src: 'img/parks/liptovsky-mikulas-2.webp', alt: 'Skejter na ráme v skateparku Liptovský Mikuláš' }] },
  { name: 'Skatepark KVP', city: 'Košice', area: 'Sídlisko KVP', lat: 48.7166, lng: 21.2145, about: 'Moderný park na Moskovskej triede, tu sa jazdili Majstrovstvá SR 2026.', tag: 'betón' },
  { name: 'Sketon Skatepark', city: 'Sládkovičovo', area: '', lat: 48.2003, lng: 17.6371, about: 'Domov Cube Skate Day.', tag: 'betón' },
];

/* Profily jazdcov (všetko voliteľné). Kľúč je meno bez diakritiky, malými písmenami, s pomlčkami.
     photo:     'img/riders/sebastian.webp'  (štvorcová fotka, aspoň 300 × 300 px; kým chýba, ukáže sa avatar s iniciálami)
     instagram: 'prezyvka'
     city:      'Bratislava'
     look:      { deck: 'black', grip: 'ghost', wheels: 'red', trucks: 'black' }   (vzhľad dosky v rebríčku)
                deck: cream | black | red | ghosts | poster, grip: black | ghost | red,
                wheels: cream | red | black, trucks: silver | black | red
                Každá časť môže byť aj farba, napr. grip: '#F4C2D7', wheels: '#39FF14', trucks: '#E2B53C'.
   Príklad:
     'sebastian-kozmann': { instagram: 'sebo', city: 'Bratislava', look: { deck: 'black', wheels: 'red' } }, */
export const RIDERS = {
  'sebastian-kozmann': { photo: 'img/riders/sebastian-kozmann.webp', look: { deck: 'image', deckImage: 'img/riders/sebastian-kozmann-deck.webp', deckTone: '#6b6359', grip: 'black', wheels: 'cream', trucks: 'silver', truckX: [-.225, .199] } },
  'tomas-cekovsky': { photo: 'img/riders/tomas-cekovsky.webp', photoPos: '50% 20%', photoFlip: true },
  'dominik-hreus': { photo: 'img/riders/dominik-hreus.webp' },
  'marek-kupkovic': { photo: 'img/riders/marek-kupkovic.webp' },
  'jakub-sluka': { photo: 'img/riders/jakub-sluka.webp', look: { deck: '#C9A15C', grip: 'black', wheels: '#E8D6A8', trucks: 'silver' } },
  'marian-holik': { photo: 'img/riders/marian-holik.webp' },
};

/* Súkromie jazdcov. Predvolene sa mená ukazujú celé (rovnako ako na Instagrame).
   Ak si rodič alebo jazdec praje skrátené meno, pridaj riadok:
     'marek-kupkovic': 'initial'    ->  na webe sa ukáže „Marek K.“
   Kľúč je meno bez diakritiky malými písmenami, slová spojené pomlčkou. */
export const RIDER_PRIVACY = {};

/* Skate crew. Členov priradíš v profile jazdca (políčko crew = id crew) alebo tu v members (mená ako v rebríčku).
   instagram doplň bez @. organizer = ako sa crew píše pri eventoch v kalendári (spojí ich eventy). */
export const CREWS = [
  { id: 'gosko', name: 'GOSko crew', city: 'Bratislava', instagram: 'gosko.sk', organizer: 'GOSko', about: 'Partia, ktorá robí Game of S.K.A.T.E. po Slovensku. Eventy, rebríček a tento web.', members: [] },
  { id: '3style', name: '3Style Academy', city: 'Bratislava', instagram: '3styleacademy.eu', organizer: '3Style', about: 'Akadémia akčných športov, tréningy a tábory pre mladých jazdcov.', members: [] },
  { id: 'tlakerz', hidden: true, name: 'Tlakerz', city: '', instagram: '', organizer: 'Tlakerz', about: 'Skate crew. Popis doplníme.', members: [] },
  { id: 'cube', hidden: true, name: 'Cube Skateshop', city: 'Sládkovičovo', instagram: '', organizer: 'CubeSkateshop.sk', about: 'Skateshop a organizátor Cube Skate Day.', members: [] },
  { id: 'hangair', hidden: true, name: 'Hangair', city: 'Bratislava', instagram: '', organizer: 'Hangair', about: 'Akadémia akčných športov vo Vajnoroch, vnútorný aj vonkajší park.', members: [] },
];

/* =====================================================================
   TRIKY: stránka /triky (slovník trikov, „Trik dňa“ a „Hádž trik“ pre Game of S.K.A.T.E.)
   Upravuješ len tento blok:
   - TRICKS: pridaj, uprav alebo zmaž riadok. name = názov, level = zaklad | stredne | tazke,
     how = ako sa robí (1 – 2 vety), tip = rada navyše (nepovinné).
   - Trik dňa sa mení každý deň sám a prejde všetky triky, kým sa zopakuje.
   - TRICKS_PAGE: nadpis a texty stránky. Keď dáš TRICKS_PAGE.enabled = false, stránka aj odkazy zmiznú.
   ===================================================================== */
export const TRICKS_PAGE = {
  enabled: true,
  title: 'Triky',
  lead: 'Slovník trikov, trik dňa a hádzanie trikov na Game of S.K.A.T.E. Nájdeš tu, čo sa dá robiť a ako na to.',
  /* text nad hádzaním trikov */
  gosIntro: 'Hádž si trik a zahraj si Game of S.K.A.T.E. aj s kamošom. Kto trik nedá, dostane písmeno. Kto zbiera S, K, A, T, E ako prvý, prehral.',
  /* upozornenie pod zoznamom */
  safety: 'Bezpečnosť na prvom mieste: prilba, chrániče a nové triky najprv na rovine alebo v bezpečnom parku.',
};
export const TRICK_LEVELS = [
  { id: 'zaklad', label: 'Základ' },
  { id: 'stredne', label: 'Stredné' },
  { id: 'tazke', label: 'Ťažké' },
];
export const TRICKS = [
  { name: 'Ollie', level: 'zaklad', how: 'Zadnou nohou tlačíš tail dosky k zemi a prednou nohou šmykneš po grip páske dopredu. Doska sa zdvihne a ty ju vo vzduchu vyrovnáš.', tip: 'Skáč rovno hore, nie dopredu.' },
  { name: 'Fakie ollie', level: 'zaklad', how: 'Ollie pri jazde dozadu. Postoj ostáva rovnaký, doska sa len kotúľa opačným smerom.', tip: 'Najprv sa nauč fakie jazdu bez triku.' },
  { name: 'Kickturn', level: 'zaklad', how: 'Zdvihneš predok dosky na zadné kolesá a otočíš sa na mieste do strany.' },
  { name: 'Manual', level: 'zaklad', how: 'Balansuješ na zadných kolesách, predok dosky je vo vzduchu a ty sa kotúľaš ďalej.', tip: 'Ťažisko drž nad zadnými kolesami, rukami vyvažuj.' },
  { name: 'Pop shove-it', level: 'zaklad', how: 'Zadnou nohou odpáliš tail a šmykneš ním dozadu. Doska sa otočí o pol obrátky pod tebou a ty pristaneš späť na ňu.', tip: 'Nohy drž nad skrutkami, nech sa doska točí pod nimi.' },
  { name: 'Drop in', level: 'zaklad', how: 'Postavíš sa na hranu rampy so zadnými kolesami za hranou, nakloníš sa dopredu a necháš dosku zísť dolu.', tip: 'Predok tela dopredu, nie späť.' },
  { name: 'Rock to fakie', level: 'zaklad', how: 'Na vrchu rampy preklopíš predok dosky cez hranu, krátko sa oprieš a vrátiš sa dolu dozadu.' },
  { name: 'Frontside 180', level: 'zaklad', how: 'Ollie, pri ktorom sa so skokom otočíš o pol obrátky tak, že ti ide dopredu hrudník. Dosku otáčaš s telom.', tip: 'Backside je to isté, ale chrbtom dopredu.' },
  { name: 'Backside 180', level: 'zaklad', how: 'Ollie s otočením tela a dosky o pol obrátky, pri ktorom ti ide dopredu chrbát.' },

  { name: 'Kickflip', level: 'stredne', how: 'Ollie, pri ktorom prednou nohou kopneš cez hranu dosky von. Doska sa v lete otočí o celú obrátku okolo dlhej osi, ty ju chytíš a pristaneš.', tip: 'Doska ide tam, kam ukazuje špička predného chodidla.' },
  { name: 'Heelflip', level: 'stredne', how: 'Podobné ako kickflip, ale prednou nohou kopneš pätou. Doska sa točí na opačnú stranu.' },
  { name: 'Nollie', level: 'stredne', how: 'Ollie, ktorý odpáliš z nosa dosky. Predná noha tlačí dolu a zadná šmykne po páske.' },
  { name: 'Switch ollie', level: 'stredne', how: 'Ollie v opačnom postoji, než ho jazdíš normálne. Hlavne ťa to naučí cítiť dosku obidvoma nohami.' },
  { name: 'Nose manual', level: 'stredne', how: 'To isté ako manual, ale balansuješ na predných kolesách.' },
  { name: '50-50 grind', level: 'stredne', how: 'Naskočíš na hranu alebo zábradlie a kĺžeš po ňom oboma osami dosky naraz.', tip: 'Skáč šikmo, nie kolmo na hranu.' },
  { name: '5-0 grind', level: 'stredne', how: 'Kĺžeš len po zadnej osi a predok dosky máš vo vzduchu.' },
  { name: 'Nosegrind', level: 'stredne', how: 'Kĺžeš len po prednej osi a zadok dosky máš vo vzduchu.' },
  { name: 'Boardslide', level: 'stredne', how: 'Hranu máš v strede dosky, doska je kolmo na ňu. Kĺžeš po spodku dosky medzi osami.', tip: 'Skoč s ollie a otoč dosku o štvrť obrátky.' },
  { name: 'Noseslide', level: 'stredne', how: 'Kĺžeš po hrane špičkou dosky, doska je naprieč hrane.' },
  { name: 'Tailslide', level: 'stredne', how: 'Kĺžeš po hrane zadnou časťou dosky, doska je naprieč hrane.' },
  { name: 'Axle stall', level: 'stredne', how: 'Zadné osi položíš na hranu rampy, na chvíľu sa zastavíš a potom sa dolu vrátiš.' },
  { name: 'Fakie kickflip', level: 'stredne', how: 'Kickflip pri jazde dozadu.' },
  { name: 'Varial kickflip', level: 'stredne', how: 'Kickflip spojený s pop shove-it, takže doska sa točí naplocho aj okolo dlhej osi.' },

  { name: '360 shove-it', level: 'tazke', how: 'Pop shove-it, pri ktorom sa doska otočí o celú obrátku pod nohami a ty ju chytíš.', tip: 'Silnejší šmyk zadnou nohou dozadu a skok nad dosku.' },
  { name: 'Tre flip (360 flip)', level: 'tazke', how: '360 shove-it a kickflip naraz. Doska sa točí naplocho aj okolo dlhej osi.' },
  { name: 'Hardflip', level: 'tazke', how: 'Frontside pop shove-it spojený s kickflipom. Doska sa ti zdanlivo prevalí cez nohy.' },
  { name: 'Varial heelflip', level: 'tazke', how: 'Frontside pop shove-it spojený s heelflipom.' },
  { name: 'Backside flip', level: 'tazke', how: 'Backside 180 s kickflipom v jednom skoku.' },
  { name: 'Nollie flip', level: 'tazke', how: 'Kickflip, ktorý odpáliš z nosa dosky ako nollie.' },
  { name: 'Switch kickflip', level: 'tazke', how: 'Kickflip v opačnom postoji. Veľká výzva pre koordináciu.' },
  { name: 'Impossible', level: 'tazke', how: 'Doska sa zvisle obtočí okolo zadnej nohy a ty ju v lete chytíš pod seba.' },
  { name: 'Bigspin', level: 'tazke', how: '360 shove-it spojený s otočením tela o pol obrátky v rovnakom smere.' },
];
