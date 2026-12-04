-- main / A: front and Edge rollback first. Ownership rows remain unchanged.
begin;
drop function if exists public.card_statistics_personal_v1(text,jsonb,integer,boolean);
notify pgrst,'reload schema';
commit;
