-- =====================================================================
-- AURÉLUNE Fine Jewellery — Complete PostgreSQL Database Schema (Supabase)
-- Covers all 16 core e-commerce tables, relationships, indexes & RLS.
-- Run this entire script inside Supabase Dashboard -> SQL Editor.
-- =====================================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- 1. USERS (Customer & Admin profiles linked to Supabase auth.users)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  phone text,
  preferred_currency text not null default 'USD' check (preferred_currency in ('INR', 'USD')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. ROLES & USER_ROLES (Admins/Roles)
create table if not exists public.roles (
  id serial primary key,
  name text not null unique check (name in ('customer', 'admin', 'super_admin')),
  description text
);

insert into public.roles (name, description)
values
  ('customer', 'Standard jewellery storefront customer'),
  ('admin', 'Authorized AURÉLUNE store administrator')
on conflict (name) do nothing;

create table if not exists public.user_roles (
  user_id uuid not null references public.users(id) on delete cascade,
  role_id int not null references public.roles(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  primary key (user_id, role_id)
);

-- Helper function to check if current user is an admin
create or replace function public.is_admin(uid uuid)
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1
    from public.user_roles ur
    join public.roles r on r.id = ur.role_id
    where ur.user_id = uid and r.name in ('admin', 'super_admin')
  );
$$;

-- 3. PRODUCT CATEGORIES
create table if not exists public.product_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  image_url text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 4. PRODUCTS
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.product_categories(id) on delete set null,
  slug text not null unique,
  name text not null,
  subtitle text,
  description text not null,
  metal text not null,
  material text not null,
  price_usd numeric(12, 2) not null check (price_usd >= 0),
  price_inr numeric(12, 2) not null check (price_inr >= 0),
  is_new_arrival boolean not null default false,
  is_bestseller boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. PRODUCT IMAGES
create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  image_url text not null,
  alt_text text,
  is_primary boolean not null default false,
  sort_order int not null default 0
);

-- 6. PRODUCT VARIANTS (Metal finish & Size combinations)
create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  sku text not null unique,
  metal_finish text not null,
  size_label text not null,
  price_adjustment_usd numeric(10, 2) not null default 0,
  price_adjustment_inr numeric(10, 2) not null default 0
);

-- 7. INVENTORY
create table if not exists public.inventory (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null unique references public.product_variants(id) on delete cascade,
  quantity_available int not null default 0 check (quantity_available >= 0),
  low_stock_threshold int not null default 3,
  updated_at timestamptz not null default now()
);

-- 8. ADDRESSES
create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  full_name text not null,
  phone text not null,
  street_line text not null,
  city text not null,
  state_province text not null,
  postal_code text not null,
  country text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

-- 9. ORDERS
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references public.users(id) on delete set null,
  customer_email text not null,
  customer_name text not null,
  shipping_address jsonb not null,
  currency text not null check (currency in ('INR', 'USD')),
  subtotal_amount numeric(12, 2) not null check (subtotal_amount >= 0),
  shipping_amount numeric(12, 2) not null default 0 check (shipping_amount >= 0),
  total_amount numeric(12, 2) not null check (total_amount >= 0),
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  tracking_number text,
  courier_name text,
  estimated_delivery text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 10. ORDER ITEMS
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  product_name text not null,
  variant_label text not null,
  size_label text not null,
  quantity int not null check (quantity > 0),
  unit_price numeric(12, 2) not null check (unit_price >= 0)
);

-- 11. PAYMENTS (Never stores raw card numbers; only gateway references)
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  gateway text not null check (gateway in ('razorpay', 'stripe')),
  gateway_order_id text,
  gateway_payment_id text,
  amount numeric(12, 2) not null check (amount >= 0),
  currency text not null check (currency in ('INR', 'USD')),
  status text not null default 'created'
    check (status in ('created', 'authorized', 'captured', 'failed', 'refunded')),
  verified_on_server boolean not null default false,
  created_at timestamptz not null default now()
);

-- 12. WISHLISTS
create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

-- 13. CART ITEMS
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  variant_label text not null,
  size_label text not null,
  quantity int not null default 1 check (quantity > 0),
  updated_at timestamptz not null default now()
);

-- 14. REVIEWS
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid references public.users(id) on delete set null,
  author_name text not null,
  rating int not null check (rating between 1 and 5),
  comment text not null,
  is_approved boolean not null default true,
  created_at timestamptz not null default now()
);

-- 15. CONTACT MESSAGES
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'replied', 'archived')),
  created_at timestamptz not null default now()
);

-- 16. NEWSLETTER SUBSCRIBERS
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  subscribed_at timestamptz not null default now()
);

-- =====================================================================
-- INDEXES FOR FAST QUERIES
-- =====================================================================
create index if not exists idx_products_category on public.products(category_id);
create index if not exists idx_products_slug on public.products(slug);
create index if not exists idx_orders_user on public.orders(user_id);
create index if not exists idx_orders_number on public.orders(order_number);
create index if not exists idx_order_items_order on public.order_items(order_id);
create index if not exists idx_payments_order on public.payments(order_id);

-- =====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================================
alter table public.users enable row level security;
alter table public.user_roles enable row level security;
alter table public.product_categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_variants enable row level security;
alter table public.inventory enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.wishlists enable row level security;
alter table public.cart_items enable row level security;
alter table public.reviews enable row level security;
alter table public.contact_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public read access for catalogue tables
create policy "Public read categories" on public.product_categories for select using (true);
create policy "Public read active products" on public.products for select using (is_active = true or public.is_admin(auth.uid()));
create policy "Public read product images" on public.product_images for select using (true);
create policy "Public read product variants" on public.product_variants for select using (true);
create policy "Public read inventory" on public.inventory for select using (true);
create policy "Public read approved reviews" on public.reviews for select using (is_approved = true);

-- Admin write access for catalogue & inventory
create policy "Admins manage categories" on public.product_categories for all using (public.is_admin(auth.uid()));
create policy "Admins manage products" on public.products for all using (public.is_admin(auth.uid()));
create policy "Admins manage images" on public.product_images for all using (public.is_admin(auth.uid()));
create policy "Admins manage variants" on public.product_variants for all using (public.is_admin(auth.uid()));
create policy "Admins manage inventory" on public.inventory for all using (public.is_admin(auth.uid()));

-- Users own their profile, addresses, wishlist, cart, and orders
create policy "Users view own profile" on public.users for select using (auth.uid() = id or public.is_admin(auth.uid()));
create policy "Users update own profile" on public.users for update using (auth.uid() = id);
create policy "Users manage own addresses" on public.addresses for all using (auth.uid() = user_id);
create policy "Users manage own wishlist" on public.wishlists for all using (auth.uid() = user_id);
create policy "Users manage own cart" on public.cart_items for all using (auth.uid() = user_id);
create policy "Users view own orders" on public.orders for select using (auth.uid() = user_id or public.is_admin(auth.uid()));
create policy "Admins update orders" on public.orders for update using (public.is_admin(auth.uid()));
create policy "Users view own order items" on public.order_items for select using (
  exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin(auth.uid())))
);
create policy "Users view own payments" on public.payments for select using (
  exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin(auth.uid())))
);

-- Public insert for contact messages & newsletter; admin read
create policy "Anyone can send contact message" on public.contact_messages for insert with check (true);
create policy "Admins read contact messages" on public.contact_messages for select using (public.is_admin(auth.uid()));
create policy "Anyone can subscribe newsletter" on public.newsletter_subscribers for insert with check (true);
create policy "Admins read newsletter" on public.newsletter_subscribers for select using (public.is_admin(auth.uid()));

