-- Orenzo Procurement & Warehouse add-on (non-destructive)
-- Creates purchase order tables only. Does not alter products or stock quantities.
create table if not exists public.purchase_orders (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 po_number text not null,
 supplier_id uuid references public.suppliers(id) on delete set null,
 warehouse_id uuid references public.warehouses(id) on delete set null,
 status text not null default 'draft' check(status in ('draft','ordered','received','cancelled')),
 order_date date not null default current_date,
 expected_date date,
 subtotal numeric(14,2) not null default 0,
 notes text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique(user_id,po_number)
);
create index if not exists purchase_orders_user_date_idx on public.purchase_orders(user_id,order_date desc);
create table if not exists public.purchase_order_items (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 purchase_order_id uuid not null references public.purchase_orders(id) on delete cascade,
 product_id text,
 product_name text not null,
 quantity numeric(14,3) not null check(quantity>0),
 unit text,
 unit_cost numeric(14,2) not null default 0,
 line_total numeric(14,2) not null default 0
);
create index if not exists purchase_order_items_user_po_idx on public.purchase_order_items(user_id,purchase_order_id);
alter table public.purchase_orders enable row level security;
drop policy if exists purchase_orders_owner_all on public.purchase_orders;
create policy purchase_orders_owner_all on public.purchase_orders for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
alter table public.purchase_order_items enable row level security;
drop policy if exists purchase_order_items_owner_all on public.purchase_order_items;
create policy purchase_order_items_owner_all on public.purchase_order_items for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
