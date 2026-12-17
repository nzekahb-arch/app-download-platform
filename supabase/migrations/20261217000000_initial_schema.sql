-- AppShelf initial database schema
-- Run once in Supabase SQL Editor. This migration intentionally creates no public users or admin accounts.

create type public.app_status as enum ('draft', 'published', 'archived');
create type public.release_status as enum ('draft', 'published', 'superseded');
create type public.media_type as enum ('icon', 'screenshot');

grant usage on schema public to anon, authenticated;

create table public.admin_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('admin', 'editor')),
  created_at timestamptz not null default now()
);

create table public.apps (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug = lower(slug) and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(name) between 2 and 100),
  tagline text,
  summary text not null check (char_length(summary) between 10 and 220),
  description text not null default '',
  category text not null,
  status public.app_status not null default 'draft',
  is_featured boolean not null default false,
  icon_object_key text,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create table public.app_releases (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references public.apps (id) on delete cascade,
  version text not null check (char_length(version) between 1 and 50),
  version_code bigint not null check (version_code > 0),
  release_notes text not null default '',
  apk_object_key text not null unique,
  apk_size_bytes bigint not null check (apk_size_bytes > 0),
  apk_sha256 text not null check (apk_sha256 ~ '^[a-f0-9]{64}$'),
  min_android_version text,
  status public.release_status not null default 'draft',
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  published_at timestamptz,
  unique (app_id, version),
  unique (app_id, version_code),
  unique (id, app_id)
);

create table public.app_media (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references public.apps (id) on delete cascade,
  object_key text not null unique,
  media_type public.media_type not null,
  alt_text text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.download_events (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null,
  release_id uuid not null,
  created_at timestamptz not null default now(),
  referrer text check (referrer is null or char_length(referrer) <= 500),
  foreign key (app_id) references public.apps (id) on delete restrict,
  foreign key (release_id, app_id) references public.app_releases (id, app_id) on delete restrict
);

create index apps_status_category_idx on public.apps (status, category);
create index apps_featured_published_idx on public.apps (is_featured, published_at desc) where status = 'published';
create index app_releases_app_status_idx on public.app_releases (app_id, status, published_at desc);
create index app_media_app_sort_idx on public.app_media (app_id, sort_order);
create index download_events_created_at_idx on public.download_events (created_at desc);
create index download_events_app_created_idx on public.download_events (app_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger apps_set_updated_at
before update on public.apps
for each row execute function public.set_updated_at();

-- SECURITY DEFINER avoids recursive RLS evaluation when policies check staff roles.
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = (select auth.uid())
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_staff() from public;
revoke all on function public.is_admin() from public;
grant execute on function public.is_staff() to anon, authenticated;
grant execute on function public.is_admin() to authenticated;

alter table public.admin_profiles enable row level security;
alter table public.apps enable row level security;
alter table public.app_releases enable row level security;
alter table public.app_media enable row level security;
alter table public.download_events enable row level security;

-- Administrator role assignments are provisioned through trusted SQL or server-side code only.
create policy "Users can read their own admin profile"
on public.admin_profiles for select to authenticated
using (id = (select auth.uid()) or public.is_admin());

-- Public visitors see published catalogue records only. Staff can see drafts.
create policy "Published apps are readable"
on public.apps for select to anon, authenticated
using (status = 'published' or public.is_staff());

create policy "Staff can insert apps"
on public.apps for insert to authenticated
with check (public.is_staff());

create policy "Staff can update apps"
on public.apps for update to authenticated
using (public.is_staff())
with check (public.is_staff());

create policy "Admins can delete apps"
on public.apps for delete to authenticated
using (public.is_admin());

create policy "Published releases are readable"
on public.app_releases for select to anon, authenticated
using (
  public.is_staff()
  or (
    status = 'published'
    and exists (
      select 1 from public.apps
      where apps.id = app_releases.app_id
        and apps.status = 'published'
    )
  )
);

create policy "Staff can insert releases"
on public.app_releases for insert to authenticated
with check (public.is_staff());

create policy "Staff can update releases"
on public.app_releases for update to authenticated
using (public.is_staff())
with check (public.is_staff());

create policy "Admins can delete releases"
on public.app_releases for delete to authenticated
using (public.is_admin());

create policy "Published app media is readable"
on public.app_media for select to anon, authenticated
using (
  public.is_staff()
  or exists (
    select 1 from public.apps
    where apps.id = app_media.app_id
      and apps.status = 'published'
  )
);

create policy "Staff can insert app media"
on public.app_media for insert to authenticated
with check (public.is_staff());

create policy "Staff can update app media"
on public.app_media for update to authenticated
using (public.is_staff())
with check (public.is_staff());

create policy "Admins can delete app media"
on public.app_media for delete to authenticated
using (public.is_admin());

-- Download events are written by the trusted server-side download endpoint only.
-- Authenticated staff can read analytics; there are intentionally no client insert policies.
create policy "Staff can read download analytics"
on public.download_events for select to authenticated
using (public.is_staff());

grant select on public.apps, public.app_releases, public.app_media to anon, authenticated;
grant insert, update, delete on public.apps, public.app_releases, public.app_media to authenticated;
grant select on public.admin_profiles, public.download_events to authenticated;
