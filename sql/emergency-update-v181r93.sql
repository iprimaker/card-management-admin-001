create table public.card_emergency_update (
 id boolean primary key default true check(id),
 enabled boolean not null default false,
 min_build text not null default 'v181r93' check(min_build ~ '^v[0-9]{1,5}r[0-9]{1,5}$'),
 revision bigint not null default 1,
 updated_at timestamptz not null default now()
);
alter table public.card_emergency_update enable row level security;
insert into public.card_emergency_update(id) values(true);
revoke all on public.card_emergency_update from public,anon,authenticated;
grant select on public.card_emergency_update to anon,authenticated;
grant update(enabled,min_build,revision,updated_at) on public.card_emergency_update to authenticated;
create policy emergency_read on public.card_emergency_update for select to anon,authenticated using(true);
create policy emergency_admin_update on public.card_emergency_update for update to authenticated
 using((select auth.uid()) is not null and (select public.is_card_admin()))
 with check((select auth.uid()) is not null and (select public.is_card_admin()));
create function public.card_emergency_update_status() returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object('enabled',enabled,'min_build',min_build,'revision',revision,'updated_at',updated_at) from public.card_emergency_update where id=true;
$$;
revoke all on function public.card_emergency_update_status() from public;
grant execute on function public.card_emergency_update_status() to anon,authenticated;
create function public.card_emergency_update_save(p_enabled boolean,p_min_build text,p_revision bigint) returns jsonb language plpgsql security invoker set search_path='' as $$
declare result jsonb;
begin
 perform public.card_visibility_assert_admin();
 if p_enabled is null or p_min_build is null or p_min_build !~ '^v[0-9]{1,5}r[0-9]{1,5}$' or p_revision is null then
 raise exception '更新設定を確認してください' using errcode='22023'; end if;
 update public.card_emergency_update set enabled=p_enabled,min_build=p_min_build,revision=revision+1,updated_at=now()
 where id=true and revision=p_revision;
 if not found then raise exception '別の更新があります。再取得してください' using errcode='40001'; end if;
 return public.card_emergency_update_status();
end; $$;
revoke all on function public.card_emergency_update_save(boolean,text,bigint) from public,anon;
grant execute on function public.card_emergency_update_save(boolean,text,bigint) to authenticated;
