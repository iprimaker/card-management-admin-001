begin;
create table card_private.statistics_series_v1(scope text primary key,title text not null,sort_order integer not null);
create table card_private.statistics_all_catalog_v1(card_id text primary key,scope text not null references card_private.statistics_series_v1(scope),card jsonb not null);
create table card_private.statistics_releases_v1(id bigint generated always as identity primary key,request_key text not null,selector jsonb not null,released jsonb not null,contributions jsonb not null,saved_at timestamptz not null default clock_timestamp());
create index statistics_releases_request_v1 on card_private.statistics_releases_v1(request_key,saved_at desc);
alter table card_private.statistics_series_v1 enable row level security;
alter table card_private.statistics_all_catalog_v1 enable row level security;
alter table card_private.statistics_releases_v1 enable row level security;
revoke all on card_private.statistics_series_v1,card_private.statistics_all_catalog_v1,card_private.statistics_releases_v1 from public,anon,authenticated;
create function card_private.statistics_flags_v1(c jsonb) returns text[] language plpgsql immutable set search_path='' as $fn$
declare flags text[]:='{}';v text:=coalesce(c->>'variant','');r text:=coalesce(c->>'rarity','');s text:=coalesce(c->'series','[]')::text;code text:=coalesce(c->>'code','');
begin
 if coalesce(c->>'parallel','false')='true' or v like '%パラレル%' or r like '%パラレル%' or (c->>'game'='aipri' and code~'^[A-Z0-9]+-[0-9]+P$') then flags:=array_append(flags,'parallel');end if;
 if (v||r||s)~'サプライズ' then flags:=array_append(flags,'surprise');end if;
 if (v||r)~'ミラクル' or code~'^(AP(R)?[0-9]+|OA[0-9]+)M-' then flags:=array_append(flags,'miracle');end if;
 if (v||r||s)~'シークレット' then flags:=array_append(flags,'secret');end if;
 if s~'(プロモ|プロモーション)' or coalesce(c->>'promo','false')='true' then flags:=array_append(flags,'promo');end if;
 if (v||s)~'(特典|付録|入場者|入場プレゼント)' then flags:=array_append(flags,'bonus');end if;
 if r in ('SP','スペシャル') or s~'スペシャル.*カード' then flags:=array_append(flags,'special');end if;
 if v<>'' and v not in ('通常','パラレル','シークレット') and cardinality(flags)=0 then flags:=array_append(flags,'variant:'||v);end if;
 if r<>'' then flags:=array_append(flags,'rarity:'||case when r='スペシャル' then 'SP' else r end);end if;
 return flags;
end $fn$;
revoke all on function card_private.statistics_flags_v1(jsonb) from public,anon,authenticated;
create function card_private.statistics_catalog_v1() returns table(card_id text,scope text,rarity text,editions jsonb,flags text[]) language sql stable security definer set search_path='' as $fn$
 with cards as (
  select c.id,c.card||coalesce(o.patch,'{}') card from public.card_catalog c left join public.card_catalog_overrides o on o.card_id=c.id
 ), all_cards as (
 select c.id,case when c.card->>'game'='aikatsu' then 'aikatsu' when c.card->>'game'='aipri' and c.card->>'family' in ('おねがい','onegai') then 'onegai' when c.card->>'game'='aipri' and c.card->>'family' in ('ひみつ','himitsu') then 'himitsu' else null end scope,c.card from cards c
 union all select a.card_id,a.scope,a.card from card_private.statistics_all_catalog_v1 a
 ) select c.id,c.scope,case when c.card->>'rarity'='スペシャル' then 'SP' else coalesce(nullif(c.card->>'rarity',''),'記載なし') end,
 case when jsonb_typeof(c.card->'series')='array' then c.card->'series' else '[]'::jsonb end,card_private.statistics_flags_v1(c.card)
 from all_cards c where c.scope is not null;
$fn$;
revoke all on function card_private.statistics_catalog_v1() from public,anon,authenticated;
create function public.card_statistics_prepare_v1(p_selector jsonb default null) returns jsonb language plpgsql security definer set search_path='' set statement_timeout='8s' as $fn$
declare result jsonb;sel jsonb;scope_value text;minimum integer;rounds text[];excluded text[];fingerprint text;
begin
 if coalesce(auth.jwt()->>'role','')<>'service_role' then raise exception 'サーバー認証が必要です' using errcode='42501';end if;
 if p_selector is null then
  with catalog as materialized(select * from card_private.statistics_catalog_v1()), scopes as (
   select s.scope id,s.title,s.sort_order,
   (select coalesce(jsonb_agg(v order by v),'[]') from (select distinct e.value v from catalog c cross join lateral jsonb_array_elements_text(c.editions) e where c.scope=s.scope) a) rounds,
   (select coalesce(jsonb_agg(v order by v),'[]') from (select distinct unnest(c.flags) v from catalog c where c.scope=s.scope) a) flags
   from card_private.statistics_series_v1 s where exists(select 1 from catalog c where c.scope=s.scope)
  ) select jsonb_build_object('series',coalesce(jsonb_agg(to_jsonb(s)-'sort_order' order by s.sort_order),'[]'),'minimum_cohort',20) into result from scopes s;
  return result;
 end if;
 if jsonb_typeof(p_selector)<>'object' or exists(select 1 from jsonb_object_keys(p_selector) k where k not in ('series','rounds','minimum','excluded','include_duplicates'))
 or jsonb_typeof(p_selector->'rounds') is distinct from 'array' or jsonb_typeof(p_selector->'excluded') is distinct from 'array'
 or jsonb_typeof(p_selector->'include_duplicates') is distinct from 'boolean' or coalesce(p_selector->>'minimum','')!~'^[0-9]{3,7}$' then raise exception '集計条件を確認してください' using errcode='22023';end if;
 minimum:=(p_selector->>'minimum')::integer;scope_value:=p_selector->>'series';
 if minimum<100 or minimum>1000000 or not exists(select 1 from card_private.statistics_series_v1 where scope=scope_value) then raise exception '対象シリーズ・最低登録枚数を確認してください' using errcode='22023';end if;
 select coalesce(array_agg(distinct value order by value),'{}') into rounds from jsonb_array_elements_text(p_selector->'rounds');
 select coalesce(array_agg(distinct value order by value),'{}') into excluded from jsonb_array_elements_text(p_selector->'excluded');
 if cardinality(rounds)>30 or cardinality(excluded)>30 or exists(select 1 from unnest(rounds) v where not exists(select 1 from card_private.statistics_catalog_v1() c where c.scope=scope_value and c.editions ? v))
 or exists(select 1 from unnest(excluded) v where not exists(select 1 from card_private.statistics_catalog_v1() c where c.scope=scope_value and v=any(c.flags))) then raise exception 'だん数・除外条件を確認してください' using errcode='22023';end if;
 sel:=jsonb_build_object('series',scope_value,'rounds',to_jsonb(rounds),'minimum',minimum,'excluded',to_jsonb(excluded),'include_duplicates',(p_selector->>'include_duplicates')::boolean);
 with picked as materialized(
  select * from card_private.statistics_catalog_v1() c where c.scope=scope_value and (cardinality(rounds)=0 or c.editions ?| rounds) and not(c.flags && excluded)
 ) select coalesce(jsonb_agg(jsonb_build_object('id',card_id,'rarity',rarity) order by card_id),'[]') into result from picked;
 if jsonb_array_length(result)=0 then raise exception '条件に合うカードがありません' using errcode='22023';end if;
 fingerprint:=md5(result::text);sel:=sel||jsonb_build_object('catalog_hash',fingerprint);
 return jsonb_build_object('selector',sel,'cards',result,'series_title',(select title from card_private.statistics_series_v1 where scope=scope_value),'request_key',md5(sel::text));
end $fn$;
revoke all on function public.card_statistics_prepare_v1(jsonb) from public,anon,authenticated;
grant execute on function public.card_statistics_prepare_v1(jsonb) to service_role;
create function public.card_statistics_cached_v1(p_key text) returns jsonb language plpgsql security definer set search_path='' as $fn$
begin
 if coalesce(auth.jwt()->>'role','')<>'service_role' then raise exception 'サーバー認証が必要です' using errcode='42501';end if;
 return (select released from card_private.statistics_releases_v1 where request_key=p_key and saved_at>clock_timestamp()-interval '15 minutes' order by saved_at desc limit 1);
end $fn$;
revoke all on function public.card_statistics_cached_v1(text) from public,anon,authenticated;
grant execute on function public.card_statistics_cached_v1(text) to service_role;
create function public.card_statistics_publish_v1(p_prepared jsonb,p_parts jsonb) returns jsonb language plpgsql security definer set search_path='' set statement_timeout='10s' as $fn$
declare counts jsonb;vectors jsonb;eligible bigint;participants bigint;total bigint;kinds bigint;old record;changed bigint;output jsonb;key_value text;cached jsonb;
begin
 if coalesce(auth.jwt()->>'role','')<>'service_role' then raise exception 'サーバー認証が必要です' using errcode='42501';end if;
 if jsonb_typeof(p_parts)<>'array' or jsonb_array_length(p_parts)=0 then raise exception '登録者DBの集計が不完全です' using errcode='22023';end if;
 key_value:=p_prepared->>'request_key';
 perform pg_advisory_xact_lock(897674,61);
 cached:=public.card_statistics_cached_v1(key_value);if cached is not null then return cached;end if;
 select sum((p->>'eligible')::bigint),sum((p->>'participants')::bigint),sum((p->>'total')::bigint) into eligible,participants,total from jsonb_array_elements(p_parts) p;
 select count(distinct id.value) into kinds from jsonb_array_elements(p_parts) p cross join lateral jsonb_array_elements_text(p->'card_ids') id;
 select coalesce(jsonb_agg(to_jsonb(c) order by c.rarity),'[]') into counts from (
  select r->>'rarity' rarity,sum((r->>'copies')::bigint) copies,sum((r->>'contributors')::bigint) contributors
  from jsonb_array_elements(p_parts) p cross join lateral jsonb_array_elements(p->'counts') r group by 1
 ) c;
 if participants<20 or total<=0 or exists(select 1 from jsonb_array_elements(counts) r where (r->>'contributors')::bigint<20) then
  return jsonb_build_object('status','suppressed','message','少人数の所持情報を推測できるため、この条件の統計は出力できません。対象範囲を広げるか、少数の分類を除外してください。');
 end if;
 select coalesce(jsonb_object_agg((p->>'database')||':'||v.key,v.value),'{}') into vectors from jsonb_array_elements(p_parts) p cross join lateral jsonb_each(p->'_privacy') v;
 -- Exact result differences may only involve 0 or at least 20 account contributions.
 -- Global history prevents circumventing the check by changing administrators or sessions.
 for old in select contributions from card_private.statistics_releases_v1 loop
  select count(*) into changed from (select jsonb_object_keys(vectors) k union select jsonb_object_keys(old.contributions)) keys
  where (vectors->keys.k) is distinct from (old.contributions->keys.k);
  if changed between 1 and 19 then
   return jsonb_build_object('status','suppressed','message','既存の集計結果との差分から少人数の情報が推測されるため出力を制限しました。条件の範囲を広げてください。');
  end if;
 end loop;
 if (select coalesce(sum((v->>'copies')::bigint),0) from jsonb_array_elements(counts) v)<>total then raise exception '集計母数と内訳が一致しません';end if;
 output:=jsonb_build_object('status','ready','selector',p_prepared->'selector','series_title',p_prepared->>'series_title',
 'eligible_accounts',eligible,'participants',participants,'total',total,'kinds',kinds,'rows',(select jsonb_agg(jsonb_build_object('label',v->>'rarity','copies',(v->>'copies')::bigint) order by v->>'rarity') from jsonb_array_elements(counts) v),
 'collected_at',clock_timestamp(),'minimum_cohort',20);
 insert into card_private.statistics_releases_v1(request_key,selector,released,contributions) values(key_value,p_prepared->'selector',output,vectors);
 return output;
end $fn$;
revoke all on function public.card_statistics_publish_v1(jsonb,jsonb) from public,anon,authenticated;
grant execute on function public.card_statistics_publish_v1(jsonb,jsonb) to service_role;
notify pgrst,'reload schema';
commit;
