-- Skema tabel & storage bucket untuk CMS Ruang Setara
-- Jalankan di Supabase SQL Editor

create extension if not exists "pgcrypto";

-- 1. Tabel Portofolio (portfolio_items)
create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  category text not null check (category in ('Struktural & Kanopi', 'Interior & Railing', 'Custom Metal')),
  title text not null,
  location text not null,
  material_spec text not null,
  finish_spec text not null,
  outcome text not null,
  image_url text,
  diagram_type text not null default 'canopy' check (diagram_type in ('canopy', 'railing', 'gate', 'stair', 'facade', 'furniture')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Tabel Contoh Produk (product_samples)
create table if not exists public.product_samples (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  name text not null,
  category text not null,
  material_spec text not null,
  finish_spec text not null,
  description text not null,
  image_url text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Tabel Background Section (site_backgrounds)
create table if not exists public.site_backgrounds (
  id uuid primary key default gen_random_uuid(),
  section_key text not null unique check (section_key in ('hero', 'about', 'services', 'portfolio', 'contact')),
  image_url text not null,
  overlay_opacity numeric(3,2) not null default 0.45 check (overlay_opacity >= 0 and overlay_opacity <= 1),
  updated_at timestamptz not null default now()
);

-- Aktifkan Row Level Security (RLS)
alter table public.portfolio_items enable row level security;
alter table public.product_samples enable row level security;
alter table public.site_backgrounds enable row level security;

-- Kebijakan baca publik (halaman depan)
create policy "Public read portfolio_items" on public.portfolio_items for select using (true);
create policy "Public read product_samples" on public.product_samples for select using (true);
create policy "Public read site_backgrounds" on public.site_backgrounds for select using (true);

-- Kebijakan tulis khusus admin yang sudah login (authenticated)
create policy "Authenticated manage portfolio_items" on public.portfolio_items
  for all to authenticated using (true) with check (true);

create policy "Authenticated manage product_samples" on public.product_samples
  for all to authenticated using (true) with check (true);

create policy "Authenticated manage site_backgrounds" on public.site_backgrounds
  for all to authenticated using (true) with check (true);

-- Storage bucket publik: ruang-setara-media
insert into storage.buckets (id, name, public)
values ('ruang-setara-media', 'ruang-setara-media', true)
on conflict (id) do nothing;

create policy "Public view ruang-setara-media" on storage.objects
  for select using (bucket_id = 'ruang-setara-media');

create policy "Authenticated upload ruang-setara-media" on storage.objects
  for insert to authenticated with check (bucket_id = 'ruang-setara-media');

create policy "Authenticated update ruang-setara-media" on storage.objects
  for update to authenticated using (bucket_id = 'ruang-setara-media');

create policy "Authenticated delete ruang-setara-media" on storage.objects
  for delete to authenticated using (bucket_id = 'ruang-setara-media');
