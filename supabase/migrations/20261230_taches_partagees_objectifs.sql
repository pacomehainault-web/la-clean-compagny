-- Tâches partagées entre Enzo et Pacôme, objectifs communs et notifications.
-- Migration uniquement additive : aucune colonne ni donnée supprimée. Peut être relancée sans risque.
-- L'équipe partage un seul compte : la personne est choisie sur chaque appareil (« Qui utilise ce téléphone ? »).

-- ---------- Qui fait partie de l'équipe (mêmes prénoms que _lib/team.js) ----------
create or replace function private.team_names()
returns text[] language sql immutable set search_path = '' as $$
  select array['Enzo', 'Pacôme']::text[]
$$;

-- ---------- Tâches : pour qui, par qui, détails ----------
alter table public.tasks
  add column if not exists assignee text check (assignee is null or char_length(assignee) <= 40),
  add column if not exists created_by text check (created_by is null or char_length(created_by) <= 40),
  add column if not exists last_by text check (last_by is null or char_length(last_by) <= 40),
  add column if not exists details text check (details is null or char_length(details) <= 2000);

-- ---------- Objectifs ----------
create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  details text check (details is null or char_length(details) <= 2000),
  assignee text check (assignee is null or char_length(assignee) <= 40), -- vide = à deux
  target numeric check (target is null or target > 0),                  -- vide = objectif sans chiffre
  progress numeric not null default 0 check (progress >= 0),
  unit text check (unit is null or char_length(unit) <= 40),
  due_on date,
  done boolean not null default false,
  done_at timestamptz,
  created_by text check (created_by is null or char_length(created_by) <= 40),
  last_by text check (last_by is null or char_length(last_by) <= 40),
  created_at timestamptz not null default now()
);
alter table public.goals enable row level security;
drop policy if exists team_all_goals on public.goals;
create policy team_all_goals on public.goals for all to authenticated using (private.is_team_member()) with check (private.is_team_member());
grant select, insert, update, delete on public.goals to authenticated;

-- ---------- Nouveautés (la cloche de l'appli) ----------
create table if not exists public.team_events (
  id uuid primary key default gen_random_uuid(),
  recipient text not null,
  actor text,
  title text not null,
  body text,
  created_at timestamptz not null default now(),
  read_at timestamptz
);
create index if not exists team_events_recipient_idx on public.team_events (recipient, created_at desc);
alter table public.team_events enable row level security;
drop policy if exists team_read_events on public.team_events;
drop policy if exists team_mark_events on public.team_events;
create policy team_read_events on public.team_events for select to authenticated using (private.is_team_member());
create policy team_mark_events on public.team_events for update to authenticated using (private.is_team_member()) with check (private.is_team_member());
-- L'appli peut seulement lire les nouveautés et les marquer comme lues ; elles sont écrites par la base.
revoke all on public.team_events from anon, authenticated;
grant select, update (read_at) on public.team_events to authenticated;

-- ---------- À qui appartient chaque téléphone abonné ----------
alter table public.push_subscriptions
  add column if not exists member text check (member is null or char_length(member) <= 40);

-- Prévient une personne : cloche de l'appli + notification sur son téléphone.
-- Personne n'est prévenu de ce qu'il vient de faire lui-même.
create or replace function private.tell(p_to text, p_by text, p_title text, p_body text)
returns void language plpgsql security definer set search_path = '' as $$
declare v_secret text;
begin
  if p_to is null or p_to = p_by then return; end if;
  insert into public.team_events (recipient, actor, title, body) values (p_to, p_by, p_title, p_body);
  begin
    select secret into v_secret from private.push_config where id = 1;
    if v_secret is not null then
      perform net.http_post(
        url := 'https://ibeejsvztajwploqmnkh.supabase.co/functions/v1/team-push',
        body := jsonb_build_object('title', p_title, 'body', p_body, 'url', '/equipe-15d6wpvzsq?vue=taches', 'to', p_to),
        headers := jsonb_build_object('Content-Type', 'application/json', 'x-push-secret', v_secret)
      );
    end if;
  exception when others then
    raise warning 'notification non envoyée : %', sqlerrm; -- la tâche est enregistrée quand même
  end;
end $$;

-- Tâches et objectifs suivent les mêmes règles.
create or replace function private.on_board_change()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_goal boolean := tg_table_name = 'goals';
  v_body text;
  v_name text;
begin
  v_body := new.title || case when new.due_on is not null then ' · pour le ' || to_char(new.due_on, 'DD/MM') else '' end;

  if tg_op = 'INSERT' then
    if new.done then return new; end if;
    if new.assignee is not null then
      perform private.tell(new.assignee, new.created_by,
        coalesce(new.created_by || ' vous a ajouté ' || case when v_goal then 'un objectif' else 'une tâche' end,
                 case when v_goal then 'Nouvel objectif pour vous' else 'Nouvelle tâche pour vous' end), v_body);
    elsif new.created_by is not null then
      foreach v_name in array private.team_names() loop
        perform private.tell(v_name, new.created_by,
          case when v_goal then 'Nouvel objectif à deux' else 'Nouvelle tâche à deux' end, v_body || ' (ajouté par ' || new.created_by || ')');
      end loop;
    end if;
    return new;
  end if;

  if new.done and not old.done then
    if new.last_by is not null then
      foreach v_name in array private.team_names() loop
        -- Prévient celui qui a demandé, ou tout le monde si c'était à deux.
        if v_name = new.created_by or new.assignee is null then
          perform private.tell(v_name, new.last_by,
            case when v_goal then 'Objectif atteint' else 'Tâche terminée' end || ' par ' || new.last_by, new.title);
        end if;
      end loop;
    end if;
  elsif not new.done and new.assignee is distinct from old.assignee then
    perform private.tell(new.assignee, new.last_by,
      coalesce(new.last_by || ' vous a confié ' || case when v_goal then 'un objectif' else 'une tâche' end,
               case when v_goal then 'Nouvel objectif pour vous' else 'Nouvelle tâche pour vous' end), v_body);
  elsif not new.done and new.due_on is distinct from old.due_on then
    perform private.tell(new.assignee, new.last_by, 'Date limite modifiée',
      new.title || case when new.due_on is null then ' · plus de date limite' else ' · pour le ' || to_char(new.due_on, 'DD/MM') end);
  end if;
  return new;
end $$;

drop trigger if exists tasks_notify on public.tasks;
create trigger tasks_notify after insert or update on public.tasks for each row execute function private.on_board_change();
drop trigger if exists goals_notify on public.goals;
create trigger goals_notify after insert or update on public.goals for each row execute function private.on_board_change();

-- ---------- Rappel du matin : en retard, aujourd'hui, demain ----------
create or replace function private.remind_deadlines()
returns void language plpgsql security definer set search_path = '' as $$
declare
  r record;
  v_today date := (now() at time zone 'Europe/Paris')::date;
begin
  for r in
    select p.name, count(*) as n,
           string_agg(case when x.due_on < v_today then 'En retard : ' when x.due_on = v_today then 'Aujourd''hui : ' else 'Demain : ' end || x.title,
                      E'\n' order by x.due_on, x.title) as lines
    from unnest(private.team_names()) as p(name)
    join (
      select title, due_on, assignee, false as goal from public.tasks where not done
      union all
      select title, due_on, assignee, true from public.goals where not done
    ) x on (x.assignee = p.name or (x.goal and x.assignee is null)) and x.due_on <= v_today + 1
    group by p.name
  loop
    perform private.tell(r.name, null, r.n || case when r.n > 1 then ' échéances à ne pas oublier' else ' échéance à ne pas oublier' end, left(r.lines, 500));
  end loop;
end $$;

revoke all on function private.team_names() from public;
revoke all on function private.tell(text, text, text, text) from public;
revoke all on function private.on_board_change() from public;
revoke all on function private.remind_deadlines() from public;

-- 6 h 30 UTC = 7 h 30 l'hiver, 8 h 30 l'été.
select cron.unschedule('lcc-echeances') where exists (select 1 from cron.job where jobname = 'lcc-echeances');
select cron.schedule('lcc-echeances', '30 6 * * *', 'select private.remind_deadlines()');

-- L'appli voit tout de suite les nouvelles colonnes.
notify pgrst, 'reload schema';
