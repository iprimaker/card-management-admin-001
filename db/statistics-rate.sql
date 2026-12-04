begin;
create table card_private.statistics_requests_v1(actor uuid primary key,requested_at timestamptz not null);
alter table card_private.statistics_requests_v1 enable row level security;
revoke all on card_private.statistics_requests_v1 from public,anon,authenticated;
create function public.card_statistics_rate_v1(p_actor uuid) returns void language plpgsql security definer set search_path='' as $fn$
begin
 if coalesce(auth.jwt()->>'role','')<>'service_role' or p_actor is null then raise exception 'サーバー認証が必要です' using errcode='42501';end if;
 insert into card_private.statistics_requests_v1(actor,requested_at) values(p_actor,clock_timestamp())
 on conflict(actor) do update set requested_at=excluded.requested_at where statistics_requests_v1.requested_at<clock_timestamp()-interval '15 seconds';
 if not found then raise exception '集計の再実行は15秒ほど待ってからお試しください' using errcode='P0001';end if;
end $fn$;
revoke all on function public.card_statistics_rate_v1(uuid) from public,anon,authenticated;
grant execute on function public.card_statistics_rate_v1(uuid) to service_role;
notify pgrst,'reload schema';
commit;
