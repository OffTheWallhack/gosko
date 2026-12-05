-- Vyhlásenie o právnej zodpovednosti (HANGAIR) pri registrácii.
-- waiver = ktorú verziu človek odsúhlasil, napr. 'hangair:adult' alebo 'hangair:guardian'.
-- guardian_name = meno zákonného zástupcu, keď súhlasí za mladistvého.
-- Spustené na ostrej databáze 5. 12. 2026.
alter table public.registrations
  add column if not exists waiver text check (char_length(waiver) <= 40),
  add column if not exists guardian_name text check (char_length(guardian_name) <= 60);
