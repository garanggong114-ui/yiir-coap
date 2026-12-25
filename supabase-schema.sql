-- YIIR COAP Supabase schema (next stage: shared live records)
-- Run in Supabase SQL Editor when Garang approves connecting the database.
create table if not exists ideas (id uuid primary key default gen_random_uuid(), title text not null, owner text not null, category text, problem text, solution text, need text, stage int default 0, created_at timestamptz default now());
create table if not exists idea_notes (id uuid primary key default gen_random_uuid(), idea_id uuid references ideas(id) on delete cascade, note text not null, created_at timestamptz default now());
create table if not exists idea_comments (id uuid primary key default gen_random_uuid(), idea_id uuid references ideas(id) on delete cascade, name text not null, type text check (type in ('Question','Suggestion','I support','Challenge')), text text not null, created_at timestamptz default now());
create table if not exists bank_accounts (id uuid primary key default gen_random_uuid(), number text unique not null, name text not null, type text, currency text check (currency in ('SSP','USD')), amount numeric, rate numeric, months int, status text, created_at timestamptz default now());
create table if not exists bank_transactions (id uuid primary key default gen_random_uuid(), account_id uuid references bank_accounts(id) on delete cascade, text text not null, amount numeric not null, created_at timestamptz default now());
-- Enable RLS and add policies before public use: public read ideas/comments,
-- public insert ideas/comments/accounts, admin-only update/delete and bank records.
alter table ideas enable row level security;
alter table idea_notes enable row level security;
alter table idea_comments enable row level security;
alter table bank_accounts enable row level security;
alter table bank_transactions enable row level security;
