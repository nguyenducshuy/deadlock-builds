-- Deadlock Builds — schema cho Supabase
-- Chạy toàn bộ file này trong Supabase Dashboard → SQL Editor → New query → Run.
-- Có thể chạy lại nhiều lần (idempotent).

-- 1. Bảng admin: ai có user_id ở đây thì được tạo/sửa/xoá build
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

drop policy if exists "admins: read self" on public.admins;
create policy "admins: read self" on public.admins
  for select using (auth.uid() = user_id);

-- Hàm kiểm tra quyền admin (security definer để đọc bảng admins không vướng RLS)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

grant execute on function public.is_admin() to anon, authenticated;

-- 2. Bảng build
create table if not exists public.builds (
  id            uuid primary key default gen_random_uuid(),
  hero_id       integer not null,                       -- id tướng theo deadlock-api
  title         text not null check (char_length(title) between 1 and 120),
  summary       text,                                   -- mô tả ngắn
  notes         text,                                   -- hướng dẫn chi tiết
  item_groups   jsonb not null default '[]'::jsonb,     -- [{id, name, note, items: [item_id,...]}]
  ability_order jsonb not null default '[]'::jsonb,     -- [0..3, ...] thứ tự nâng skill (ô 1-4)
  is_published  boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists builds_hero_id_idx on public.builds (hero_id);
create index if not exists builds_published_idx on public.builds (is_published, updated_at desc);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists builds_touch_updated_at on public.builds;
create trigger builds_touch_updated_at
  before update on public.builds
  for each row execute function public.touch_updated_at();

alter table public.builds enable row level security;

-- Ai cũng xem được build đã công khai; admin xem được tất cả
drop policy if exists "builds: public read" on public.builds;
create policy "builds: public read" on public.builds
  for select using (is_published or public.is_admin());

drop policy if exists "builds: admin insert" on public.builds;
create policy "builds: admin insert" on public.builds
  for insert with check (public.is_admin());

drop policy if exists "builds: admin update" on public.builds;
create policy "builds: admin update" on public.builds
  for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "builds: admin delete" on public.builds;
create policy "builds: admin delete" on public.builds
  for delete using (public.is_admin());

-- 3. Cấp quyền admin cho tài khoản của bạn (chạy SAU khi đã tạo user trong Authentication → Users):
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'email-cua-ban@example.com';

-- 4. Cài đặt trang (bảng màu chọn ở /admin/mau…): ai cũng đọc được, chỉ admin sửa
create table if not exists public.site_settings (
  key        text primary key,
  value      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists site_settings_touch_updated_at on public.site_settings;
create trigger site_settings_touch_updated_at
  before update on public.site_settings
  for each row execute function public.touch_updated_at();

alter table public.site_settings enable row level security;

drop policy if exists "site_settings: public read" on public.site_settings;
create policy "site_settings: public read" on public.site_settings
  for select using (true);

drop policy if exists "site_settings: admin insert" on public.site_settings;
create policy "site_settings: admin insert" on public.site_settings
  for insert with check (public.is_admin());

drop policy if exists "site_settings: admin update" on public.site_settings;
create policy "site_settings: admin update" on public.site_settings
  for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "site_settings: admin delete" on public.site_settings;
create policy "site_settings: admin delete" on public.site_settings
  for delete using (public.is_admin());
