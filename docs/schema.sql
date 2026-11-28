-- FinPulse BD schema (Supabase Postgres)
create table data_sources(id serial primary key, code text unique not null, name text not null, url text, kind text check (kind in ('official','third_party','manual_csv')), terms_note text);
create table market_instruments(id serial primary key, symbol text unique not null, name text not null, asset_class text not null, currency text, default_source_id int references data_sources(id));
create table market_prices(id bigserial primary key, instrument_id int not null references market_instruments(id), value numeric not null, unit text, observed_at timestamptz not null, published_at timestamptz, source_id int not null references data_sources(id), frequency text not null, status text not null check (status in ('live','delayed','eod','latest_available','demo','unavailable')), created_at timestamptz default now(), unique(instrument_id, observed_at, source_id));
create table economic_indicators(id serial primary key, code text unique not null, name text not null, category text not null, unit text, frequency text not null, source_id int references data_sources(id));
create table economic_observations(id bigserial primary key, indicator_id int not null references economic_indicators(id), value numeric not null, unit text, observed_at date not null, published_at date, source_id int not null references data_sources(id), frequency text not null, status text not null default 'official', created_at timestamptz default now(), unique(indicator_id, observed_at, source_id));
create table news_articles(id bigserial primary key, url text unique not null, url_hash text unique not null, title_fingerprint text not null, headline text not null, publisher text not null, published_at timestamptz, category text, country text, entities text[], source_id int references data_sources(id), created_at timestamptz default now());
create table ai_conversations(id uuid primary key default gen_random_uuid(), user_id uuid, role text not null, content text not null, sources jsonb, created_at timestamptz default now());
create table user_watchlists(id uuid primary key default gen_random_uuid(), user_id uuid not null, instrument_id int references market_instruments(id), created_at timestamptz default now(), unique(user_id, instrument_id));
create table api_sync_logs(id bigserial primary key, source_id int references data_sources(id), started_at timestamptz default now(), finished_at timestamptz, status text, rows_upserted int, http_status int, error text);
create index on market_prices(instrument_id, observed_at desc);
create index on economic_observations(indicator_id, observed_at desc);
create index on news_articles(published_at desc);
create index on news_articles(category);
create index on api_sync_logs(source_id, started_at desc);
-- RLS: public read on market/economic/news tables; watchlists and conversations restricted to auth.uid()
