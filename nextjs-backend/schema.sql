-- Run in Supabase > SQL Editor

create table services (
  id            uuid primary key default gen_random_uuid(),
  name_el       text not null,
  name_en       text not null,
  duration_min  int  not null,
  price_cents   int  not null,          -- full price, e.g. 2500 = €25
  deposit_cents int  not null,          -- deposit taken online, e.g. 1000 = €10
  active        boolean not null default true
);

create table bookings (
  id                uuid primary key default gen_random_uuid(),
  service_id        uuid not null references services(id),
  customer_id       uuid references auth.users(id),
  customer_name     text not null,
  customer_phone    text not null,
  customer_email    text,
  start_time        timestamptz not null,
  end_time          timestamptz not null,
  status            text not null default 'pending'
                    check (status in ('pending','confirmed','cancelled','expired')),
  deposit_cents     int  not null,
  stripe_session_id text unique,
  stripe_payment_id text,
  created_at        timestamptz not null default now()
);

-- Stops two people holding or booking the same start time
create unique index one_booking_per_slot
  on bookings (start_time)
  where status in ('pending','confirmed');

-- Customers can read only their own bookings; the server (service role) does all writes
alter table bookings enable row level security;
create policy "own bookings" on bookings
  for select using (auth.uid() = customer_id);

alter table services enable row level security;
create policy "public services" on services
  for select using (active);
