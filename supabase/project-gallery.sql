create table if not exists public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  storage_path text not null unique,
  alt_text text not null default '' check (char_length(alt_text) <= 200),
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now()
);

create index if not exists project_images_project_order_idx
on public.project_images (project_id, sort_order, created_at);

alter table public.project_images enable row level security;

grant select on public.project_images to anon, authenticated;
grant insert, update, delete on public.project_images to authenticated;

drop policy if exists "Anyone can read images for published projects" on public.project_images;
create policy "Anyone can read images for published projects"
on public.project_images for select
to anon, authenticated
using (
  exists (
    select 1
    from public.projects
    where projects.id = project_images.project_id
      and (
        projects.published
        or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
      )
  )
);

drop policy if exists "Admins can insert project gallery images" on public.project_images;
create policy "Admins can insert project gallery images"
on public.project_images for insert
to authenticated
with check (
  (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

drop policy if exists "Admins can update project gallery images" on public.project_images;
create policy "Admins can update project gallery images"
on public.project_images for update
to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can delete project gallery images" on public.project_images;
create policy "Admins can delete project gallery images"
on public.project_images for delete
to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
