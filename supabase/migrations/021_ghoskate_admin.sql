-- =====================================================================
-- 021: hra Ghoskate (/ghoskate/hra/) len pre adminov.
-- Web aj repozitár sú verejné, preto je balík hry (ghoskate/hra/hra.bin) zašifrovaný (AES-GCM).
-- Kľúč je v tejto tabuľke a prečíta ho len prihlásený admin (RLS is_admin()).
-- Samotný kľúč do repozitára NEPATRÍ, vkladá sa priamo v databáze (id = 'hra').
-- =====================================================================
begin;
create table if not exists public.ghoskate_access (
  id text primary key,
  key text not null,
  updated_at timestamptz not null default now()
);
alter table public.ghoskate_access enable row level security;
revoke all on public.ghoskate_access from public, anon, authenticated;
grant select on public.ghoskate_access to authenticated;
drop policy if exists "Kľúč hry číta len admin" on public.ghoskate_access;
create policy "Kľúč hry číta len admin" on public.ghoskate_access for select to authenticated using (public.is_admin());
notify pgrst, 'reload schema';
commit;
