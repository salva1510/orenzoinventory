-- Orenzo Inventory Pro Enterprise Upgrade — additive, non-destructive migration
-- Run in Supabase SQL Editor while signed in as project owner.
-- This migration does NOT update/delete existing products or change any stock quantities.

create extension if not exists pgcrypto;

create table if not exists public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null,
  product_name text not null,
  movement_type text not null check (movement_type in ('stock_in','stock_out','adjustment','return','damage','transfer_in','transfer_out')),
  quantity numeric(14,3) not null check (quantity > 0),
  previous_quantity numeric(14,3),
  new_quantity numeric(14,3),
  unit text,
  reference text,
  notes text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists stock_movements_user_created_idx on public.stock_movements(user_id, created_at desc);
create index if not exists stock_movements_user_product_idx on public.stock_movements(user_id, product_id, created_at desc);

create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  contact_person text,
  phone text,
  email text,
  address text,
  notes text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, name)
);

create table if not exists public.warehouses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  code text,
  address text,
  is_default boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique(user_id, name)
);

create table if not exists public.warehouse_stock (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  warehouse_id uuid not null references public.warehouses(id) on delete cascade,
  product_id text not null,
  quantity numeric(14,3) not null default 0 check (quantity >= 0),
  updated_at timestamptz not null default now(),
  unique(user_id, warehouse_id, product_id)
);

create table if not exists public.product_batches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null,
  batch_number text,
  expiry_date date,
  quantity numeric(14,3) not null default 0 check (quantity >= 0),
  unit text,
  warehouse_id uuid references public.warehouses(id) on delete set null,
  received_at timestamptz not null default now(),
  notes text
);
create index if not exists product_batches_expiry_idx on public.product_batches(user_id, expiry_date);

create table if not exists public.sales_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  order_number text,
  status text not null default 'completed' check (status in ('draft','completed','voided','refunded')),
  subtotal numeric(14,2) not null default 0,
  discount numeric(14,2) not null default 0,
  total numeric(14,2) not null default 0,
  notes text,
  sold_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists sales_orders_user_sold_idx on public.sales_orders(user_id, sold_at desc);

create table if not exists public.sales_order_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  order_id uuid not null references public.sales_orders(id) on delete cascade,
  product_id text,
  product_name text not null,
  quantity numeric(14,3) not null check (quantity > 0),
  unit text,
  unit_cost numeric(14,2),
  unit_price numeric(14,2) not null default 0,
  line_total numeric(14,2) not null default 0
);

create table if not exists public.backup_snapshots (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null default 'Manual backup',
  payload jsonb not null,
  record_count integer not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists backup_snapshots_user_created_idx on public.backup_snapshots(user_id, created_at desc);

create table if not exists public.staff_members (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  staff_user_id uuid references auth.users(id) on delete set null,
  email text not null,
  role text not null default 'staff' check (role in ('admin','manager','staff','viewer')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique(owner_user_id, email)
);

-- Optional product pricing/supplier metadata. Nullable defaults preserve all existing rows.
alter table public.products add column if not exists purchase_cost numeric(14,2);
alter table public.products add column if not exists selling_price numeric(14,2);
alter table public.products add column if not exists supplier_id uuid references public.suppliers(id) on delete set null;

-- Row-level security: every business table is isolated by its owning account.
do $$
declare t text;
begin
  foreach t in array array['stock_movements','suppliers','warehouses','warehouse_stock','product_batches','sales_orders','sales_order_items','backup_snapshots'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists %I on public.%I', t || '_owner_all', t);
    execute format('create policy %I on public.%I for all using (auth.uid() = user_id) with check (auth.uid() = user_id)', t || '_owner_all', t);
  end loop;
  alter table public.staff_members enable row level security;
  drop policy if exists staff_members_owner_all on public.staff_members;
  create policy staff_members_owner_all on public.staff_members
    for all using (auth.uid() = owner_user_id) with check (auth.uid() = owner_user_id);
end $$;

-- Explicitly keep product rows protected by their existing user_id ownership.
alter table public.products enable row level security;
