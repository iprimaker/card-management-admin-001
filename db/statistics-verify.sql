-- Read-only: run on each DB; expect anon=false, authenticated=false, service_role=true.
select n.nspname,p.proname,p.prosecdef,p.proconfig,
 has_function_privilege('anon',p.oid,'execute') anon,
 has_function_privilege('authenticated',p.oid,'execute') authenticated,
 has_function_privilege('service_role',p.oid,'execute') service_role
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public' and p.proname like 'card_statistics_%';
-- Operations only. All four private tables should have RLS=true.
select c.relname,c.relrowsecurity from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='card_private' and c.relname like 'statistics_%' and c.relkind='r';
-- Do not SELECT individual private release contributions into browser exports.
