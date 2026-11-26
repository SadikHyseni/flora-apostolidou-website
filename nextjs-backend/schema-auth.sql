-- Run in Supabase > SQL Editor, after schema.sql

-- 1. Profiles: one row per user, with a role
create table profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  full_name  text,
  phone      text,
  role       text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

-- 2. Create a profile automatically when someone registers
create function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'phone');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3. Helper: is the logged-in user an admin?
create function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin');
$$;

-- 4. Security rules
alter table profiles enable row level security;

create policy "read own profile or admin" on profiles
  for select using (auth.uid() = id or public.is_admin());

-- Users may edit their name and phone, but never their role
revoke update on profiles from authenticated;
grant update (full_name, phone) on profiles to authenticated;
create policy "update own profile" on profiles
  for update using (auth.uid() = id);

-- Admin can see and change all bookings
create policy "admin reads bookings" on bookings
  for select using (public.is_admin());
create policy "admin updates bookings" on bookings
  for update using (public.is_admin());

-- Admin can manage services
create policy "admin manages services" on services
  for all using (public.is_admin()) with check (public.is_admin());

-- 5. Make Flora the admin (after she has registered on the site)
-- update profiles set role = 'admin'
-- where id = (select id from auth.users where email = 'flora@example.com');
