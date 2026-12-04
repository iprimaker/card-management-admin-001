-- Apply identically to main and A. Adds no writes to ownership tables.
begin;
create function public.card_statistics_personal_v1(p_expected_prefix text,p_cards jsonb,p_minimum integer,p_include_duplicates boolean)
returns jsonb language plpgsql security definer set search_path='' set statement_timeout='8s' as $fn$
declare result jsonb;
begin
 if coalesce(auth.jwt()->>'role','')<>'service_role' then raise exception 'サーバー認証が必要です' using errcode='42501';end if;
 if not exists(select 1 from card_private.shard_config_v1 where id and prefix=p_expected_prefix) then raise exception '接続先DBが一致しません' using errcode='22023';end if;
 if p_minimum is null or p_minimum<100 or p_minimum>1000000 or p_include_duplicates is null
 or jsonb_typeof(p_cards) is distinct from 'array' or jsonb_array_length(p_cards)>20000 then raise exception '集計条件を確認してください' using errcode='22023';end if;
 if exists(select 1 from jsonb_array_elements(p_cards) c where jsonb_typeof(c)<>'object' or coalesce(length(c->>'id'),0) not between 1 and 250 or coalesce(length(c->>'rarity'),0) not between 1 and 200)
 or (select count(*) from jsonb_array_elements(p_cards))<>(select count(distinct c->>'id') from jsonb_array_elements(p_cards) c) then raise exception 'カード条件を確認してください' using errcode='22023';end if;
 with owned as materialized (
  select user_id,card_id,sum(quantity)::bigint quantity from (
   select user_id,card_id,quantity from public.card_ownership where quantity>0
   union all select user_id,card_id,quantity from public.card_all_ownership where quantity>0
  ) x group by user_id,card_id
 ), eligible as materialized (
  select user_id from owned group by user_id having sum(quantity)>=p_minimum
 ), selected as materialized (
  select o.user_id,o.card_id,o.quantity,c.value->>'rarity' rarity,
   case when p_include_duplicates then o.quantity else 1 end n
  from owned o join eligible e using(user_id)
  join jsonb_array_elements(p_cards) c on c.value->>'id'=o.card_id
 ), counts as (
  select rarity,sum(n) copies,count(distinct user_id) contributors from selected group by rarity
 ), vectors as (
  select e.user_id,md5(coalesce(string_agg(s.card_id||':'||s.n::text,',' order by s.card_id),'')) digest
  from eligible e left join selected s using(user_id) group by e.user_id
 ) select jsonb_build_object('prefix',p_expected_prefix,
  'eligible',(select count(*) from eligible),'participants',(select count(distinct user_id) from selected),
  'total',(select coalesce(sum(n),0) from selected),
  'counts',(select coalesce(jsonb_agg(to_jsonb(c) order by rarity),'[]') from counts c),
  'card_ids',(select coalesce(jsonb_agg(distinct card_id),'[]') from selected),
  '_privacy',(select coalesce(jsonb_object_agg(md5(user_id::text),digest),'{}') from vectors)
 ) into result;
 return result;
end $fn$;
revoke all on function public.card_statistics_personal_v1(text,jsonb,integer,boolean) from public,anon,authenticated;
grant execute on function public.card_statistics_personal_v1(text,jsonb,integer,boolean) to service_role;
notify pgrst,'reload schema';
commit;
