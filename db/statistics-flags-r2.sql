create or replace function card_private.statistics_flags_v1(c jsonb) returns text[] language plpgsql immutable set search_path='' as $fn$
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
notify pgrst,'reload schema';
