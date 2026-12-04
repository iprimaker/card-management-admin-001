-- Operations only. Keep private release history to preserve inference protections.
begin;
drop function if exists public.card_statistics_prepare_v1(jsonb);
drop function if exists public.card_statistics_publish_v1(jsonb,jsonb);
drop function if exists public.card_statistics_cached_v1(text);
drop function if exists public.card_statistics_rate_v1(uuid);
notify pgrst,'reload schema';
commit;
