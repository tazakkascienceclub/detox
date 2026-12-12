-- Skema backend detox.scientaz.id. Sudah diterapkan ke proyek Supabase "Website science"
-- (ref rxfmwgubbmwlyxeefbdk) sebagai migrasi "detox_backend". File ini sebagai catatan/cadangan.

create table if not exists public.detox_testimoni (
  id         bigint generated always as identity primary key,
  nama       text not null check (char_length(btrim(nama)) between 2 and 60),
  peran      text check (peran is null or char_length(peran) <= 60),
  pesan      text not null check (char_length(btrim(pesan)) between 10 and 600),
  bahasa     text not null default 'id' check (bahasa in ('id','en','ar')),
  status     text not null default 'menunggu' check (status in ('menunggu','disetujui','ditolak')),
  created_at timestamptz not null default now()
);
create index if not exists detox_testimoni_status_idx on public.detox_testimoni (status, created_at desc);
alter table public.detox_testimoni enable row level security;
create policy "detox testimoni disetujui dibaca publik" on public.detox_testimoni
  for select to anon, authenticated using (status = 'disetujui');
create policy "detox testimoni kirim sebagai menunggu" on public.detox_testimoni
  for insert to anon, authenticated with check (status = 'menunggu');
revoke all on public.detox_testimoni from anon, authenticated;
grant select (id, nama, peran, pesan, bahasa, created_at) on public.detox_testimoni to anon, authenticated;
grant insert (nama, peran, pesan, bahasa) on public.detox_testimoni to anon, authenticated;

-- Rem spam: maks. 20 kiriman per 10 menit.
create or replace function public.detox_batas_kiriman()
returns trigger language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  select count(*) into n from public.detox_testimoni where created_at > now() - interval '10 minutes';
  if n >= 20 then
    raise exception 'Terlalu banyak kiriman, coba lagi beberapa menit lagi' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function public.detox_batas_kiriman() from public, anon, authenticated;
create trigger detox_testimoni_batas before insert on public.detox_testimoni
  for each row execute function public.detox_batas_kiriman();
