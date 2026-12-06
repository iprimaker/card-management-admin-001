CREATE OR REPLACE FUNCTION card_private.verse_catalog_state_v1(p_moment timestamp with time zone)
 RETURNS TABLE(version text, next_transition timestamp with time zone)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
 SELECT md5(
  coalesce((SELECT r.version FROM public.card_verse_revision r WHERE r.id=1),'0')||':'||
  coalesce(string_agg(v.card_id||':'||v.revision::text||':'||
   (v.state='pending' OR(v.state='approved' AND v.starts_at<=p_moment AND (v.ends_at IS NULL OR p_moment<v.ends_at)))::text,
   ',' ORDER BY v.card_id),'')),
  min(CASE WHEN v.state='approved' AND v.starts_at>p_moment THEN v.starts_at
   WHEN v.state='approved' AND v.ends_at>p_moment THEN v.ends_at END)
 FROM public.card_visibility_reviews v
 JOIN public.card_verse_coordinates c ON c.id=v.card_id;
$function$;


CREATE OR REPLACE FUNCTION card_private.verse_catalog_build_v1(p_version text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE moment timestamptz:=clock_timestamp(); token text; transition timestamptz; coords jsonb; parts jsonb;
 svg constant text:='<svg xmlns="http://www.w3.org/2000/svg" width="420" height="600" viewBox="0 0 420 600"><rect width="420" height="600" rx="24" fill="#f5f1f7"/><rect x="18" y="18" width="384" height="564" rx="18" fill="white" stroke="#e7d9e8"/><g text-anchor="middle" fill="#746275" font-family="sans-serif"><text x="210" y="230" font-size="30">この@kind@の画像は</text><text x="210" y="290" font-size="40">@date@</text><text x="210" y="350" font-size="42">非表示です</text></g></svg>';
BEGIN
 SELECT md5(coalesce((SELECT r.version FROM public.card_verse_revision r WHERE r.id=1),'0')||':'||coalesce(string_agg(v.card_id||':'||v.revision::text||':'||
 (v.state='pending' OR(v.state='approved' AND v.starts_at<=moment AND (v.ends_at IS NULL OR moment<v.ends_at)))::text,',' ORDER BY v.card_id),'')),
 min(CASE WHEN v.state='approved' AND v.starts_at>moment THEN v.starts_at WHEN v.state='approved' AND v.ends_at>moment THEN v.ends_at END)
 INTO token,transition FROM public.card_visibility_reviews v JOIN public.card_verse_coordinates c ON c.id=v.card_id;
 IF p_version=token THEN RETURN jsonb_build_object('version',token,'omitted',true,'server_time',moment,'next_transition',transition); END IF;
 WITH settings AS MATERIALIZED (
 SELECT v.*,coalesce(v.state='pending' OR(v.state='approved' AND v.starts_at<=moment AND (v.ends_at IS NULL OR moment<v.ends_at)),false) AS active,
 'data:image/svg+xml;base64,'||replace(encode(convert_to(replace(replace(svg,'@kind@','コーデ'),'@date@',coalesce(to_char(v.ends_at AT TIME ZONE 'Asia/Tokyo','FMMM月FMDD日まで'),'公開日時未定')),'UTF8'),'base64'),E'\n','') AS notice
 FROM public.card_visibility_reviews v JOIN public.card_verse_coordinates c ON c.id=v.card_id)
 SELECT coalesce(jsonb_agg(to_jsonb(c)||CASE WHEN v.card_id IS NULL THEN '{}'::jsonb ELSE
 jsonb_build_object('image',CASE WHEN v.active AND v.hide_image THEN v.notice ELSE c.image END,
 'thumbnail',CASE WHEN v.active AND v.hide_image THEN v.notice ELSE c.thumbnail END,
 '_visibility',jsonb_build_object('image',v.active AND v.hide_image,'until',v.ends_at,'reason',v.reason))
 ||CASE WHEN v.active AND v.hide_name THEN jsonb_build_object('name',CASE v.reason WHEN 'secret' THEN 'シークレットコーデ' WHEN 'review' THEN '情報確認中のコーデ' ELSE '公開準備中のコーデ' END) ELSE '{}'::jsonb END
 ||CASE WHEN v.active AND v.hide_details THEN jsonb_build_object('code','','rarity','公開準備中','metadata','{}'::jsonb) ELSE '{}'::jsonb END END ORDER BY c.id),'[]')
 INTO coords FROM public.card_verse_coordinates c LEFT JOIN settings v ON v.card_id=c.id;
 WITH active_parts AS MATERIALIZED (
 SELECT pid AS part_id,bool_or(v.hide_image) AS hide_image,bool_or(v.hide_details) AS hide_details,
 CASE WHEN bool_or(v.ends_at IS NULL) THEN NULL ELSE max(v.ends_at) END AS ends_at
 FROM public.card_visibility_reviews v JOIN public.card_verse_coordinates c ON c.id=v.card_id CROSS JOIN LATERAL unnest(c.part_ids) pid
 WHERE v.state='pending' OR(v.state='approved' AND v.starts_at<=moment AND (v.ends_at IS NULL OR moment<v.ends_at)) GROUP BY pid)
 SELECT coalesce(jsonb_agg(to_jsonb(p)||CASE WHEN a.part_id IS NULL THEN '{}'::jsonb ELSE
 jsonb_build_object('image',CASE WHEN a.hide_image THEN 'data:image/svg+xml;base64,'||replace(encode(convert_to(replace(replace(svg,'@kind@','パーツ'),'@date@',coalesce(to_char(a.ends_at AT TIME ZONE 'Asia/Tokyo','FMMM月FMDD日まで'),'公開日時未定')),'UTF8'),'base64'),E'\n','') ELSE p.image END)
 ||CASE WHEN a.hide_details THEN jsonb_build_object('buzz',NULL,'codes','[]'::jsonb,'metadata','{}'::jsonb) ELSE '{}'::jsonb END END ORDER BY p.id),'[]')
 INTO parts FROM public.card_verse_parts p LEFT JOIN active_parts a ON a.part_id=p.id;
 RETURN jsonb_build_object('version',token,'omitted',false,'coordinates',coords,'parts',parts,'server_time',moment,'next_transition',transition);
END $function$;


CREATE OR REPLACE FUNCTION public.card_visibility_admin_save(p_input jsonb)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v public.card_visibility_reviews%ROWTYPE; c jsonb; bk text; start_time timestamptz;end_time timestamptz;
BEGIN
 PERFORM public.card_visibility_assert_admin();
 PERFORM pg_advisory_xact_lock(20261025,151);
 SELECT * INTO v FROM public.card_visibility_reviews WHERE card_id=p_input->>'card_id' FOR UPDATE;
 IF v.card_id IS NOT NULL AND v.revision IS DISTINCT FROM (p_input->>'revision')::uuid THEN
 RAISE EXCEPTION '設定が変更されました。一覧を更新してください' USING ERRCODE='40001'; END IF;
 IF EXISTS(SELECT 1 FROM public.card_catalog WHERE id=p_input->>'card_id') AND EXISTS(SELECT 1 FROM public.card_verse_coordinates WHERE id=p_input->>'card_id') THEN RAISE EXCEPTION 'カードとコーデのIDが重複しています'; END IF;
 IF EXISTS(SELECT 1 FROM public.card_verse_coordinates WHERE id=p_input->>'card_id') AND v.proposed_card IS NOT NULL THEN RAISE EXCEPTION 'コーデにカード候補が設定されています'; END IF;
 IF v.card_id IS NULL AND NOT EXISTS(SELECT 1 FROM public.card_catalog WHERE id=p_input->>'card_id') AND NOT EXISTS(SELECT 1 FROM public.card_verse_coordinates WHERE id=p_input->>'card_id') THEN RAISE EXCEPTION '対象カード・コーデがありません'; END IF;
 bk:=coalesce(v.batch_key,'visibility:'||(p_input->>'card_id'));
 INSERT INTO public.card_visibility_batches(batch_key,title) VALUES(bk,'公開設定の変更') ON CONFLICT DO NOTHING;
 start_time:=(p_input->>'starts_at')::timestamptz;end_time:=(p_input->>'ends_at')::timestamptz;
 IF start_time IS NULL OR (end_time IS NOT NULL AND end_time<=start_time) THEN RAISE EXCEPTION '開始日時・公開日時を確認してください';END IF;
 INSERT INTO public.card_visibility_reviews(card_id,batch_key,reason,state,starts_at,ends_at,hide_image,hide_name,hide_details)
 VALUES(p_input->>'card_id',bk,p_input->>'reason',p_input->>'state',start_time,end_time,(p_input->>'hide_image')::boolean,(p_input->>'hide_name')::boolean,(p_input->>'hide_details')::boolean)
 ON CONFLICT(card_id) DO UPDATE SET reason=excluded.reason,state=excluded.state,starts_at=excluded.starts_at,ends_at=excluded.ends_at,
 hide_image=excluded.hide_image,hide_name=excluded.hide_name,hide_details=excluded.hide_details,revision=gen_random_uuid(),updated_at=clock_timestamp();
 IF p_input->>'state'='approved' AND v.proposed_card IS NOT NULL AND v.registered_at IS NULL THEN
  IF EXISTS(SELECT 1 FROM public.card_catalog WHERE id=v.card_id AND card IS DISTINCT FROM v.proposed_card) THEN RAISE EXCEPTION '同じIDの別データがあります。既存カードを確認してください';END IF;
  INSERT INTO public.card_catalog(id,card) VALUES(v.card_id,v.proposed_card) ON CONFLICT DO NOTHING;
  UPDATE public.card_visibility_reviews SET registered_at=coalesce(registered_at,clock_timestamp()) WHERE card_id=v.card_id;
 END IF;
 IF EXISTS(SELECT 1 FROM public.card_visibility_reviews WHERE batch_key=bk AND proposed_card IS NOT NULL AND registered_at IS NOT NULL) THEN
  INSERT INTO public.card_registration_updates(batch_key,updated_on,summary,details,published)
  SELECT 'visibility-approval:'||bk,now(),b.title||'（'||count(*)||'枚）',
   jsonb_build_array('新しいカード '||count(*)||'枚を追加しました。画像などの公開予定はカード一覧でご確認いただけます。'),true
  FROM public.card_visibility_reviews x JOIN public.card_visibility_batches b ON b.batch_key=x.batch_key
  WHERE x.batch_key=bk AND x.proposed_card IS NOT NULL AND x.registered_at IS NOT NULL GROUP BY b.title
  ON CONFLICT(batch_key) DO UPDATE SET summary=excluded.summary,details=excluded.details,published=true;
 END IF;
 RETURN true;
END$function$;


CREATE OR REPLACE FUNCTION card_private.ops_admin_read_card_visibility_public_status_v150()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE moment timestamptz:=clock_timestamp(); token text; next_time timestamptz;
BEGIN
 SELECT md5(coalesce((SELECT version::text FROM public.card_catalog_revision WHERE id=1),'0')||':'||
 coalesce(string_agg(v.card_id||':'||v.revision::text||':'||v.state||':'||
 (v.state='pending' OR (v.state='approved' AND v.starts_at<=moment AND (v.ends_at IS NULL OR moment<v.ends_at)))::text,',' ORDER BY v.card_id),'')) INTO token FROM public.card_visibility_reviews v;
 SELECT min(t) INTO next_time FROM public.card_visibility_reviews v CROSS JOIN LATERAL (VALUES(v.starts_at),(v.ends_at)) d(t) WHERE v.state='approved' AND t>moment;
 RETURN jsonb_build_object('fingerprint',token,'server_time',moment,'next_transition',next_time);
END$function$;


CREATE OR REPLACE FUNCTION card_private.display_catalog_build_v24()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE cards jsonb; moment timestamptz:=clock_timestamp();transition timestamptz;
BEGIN
 SELECT min(t) INTO transition FROM public.card_visibility_reviews v CROSS JOIN LATERAL (VALUES(v.starts_at),(v.ends_at)) d(t) WHERE v.state='approved' AND t>moment;
 SELECT coalesce(jsonb_agg(result ORDER BY id),'[]') INTO cards FROM (
 SELECT c.id,CASE WHEN v.card_id IS NULL THEN c.card||coalesce(o.patch,'{}') ELSE
 CASE WHEN v.hide_details THEN jsonb_build_object('id',c.id,'game',c.card->'game','family',c.card->'family','series',coalesce(c.card->'series','[]'),'code','','character','','rarity','公開準備中','songs','[]'::jsonb,'brand','[]'::jsonb,'type','[]'::jsonb,'category','[]'::jsonb)
 ELSE (c.card||coalesce(o.patch,'{}')) END
 ||jsonb_build_object('name',CASE WHEN v.hide_name THEN CASE v.reason WHEN 'secret' THEN 'シークレットカード' WHEN 'review' THEN '情報確認中のカード' ELSE '公開準備中のカード' END ELSE coalesce(o.patch->>'name',c.card->>'name') END,
 'front',CASE WHEN v.hide_image THEN NULL ELSE coalesce(o.patch->>'front',c.card->>'front') END,
 'back',CASE WHEN v.hide_image THEN NULL ELSE coalesce(o.patch->>'back',c.card->>'back') END,
 '_visibility',jsonb_build_object('image',v.hide_image,'name',v.hide_name,'details',v.hide_details,'until',v.ends_at,'reason',v.reason)) END AS result
 FROM public.card_catalog c LEFT JOIN public.card_catalog_overrides o ON o.card_id=c.id
 LEFT JOIN public.card_visibility_reviews v ON v.card_id=c.id AND (v.state='pending' OR (v.state='approved' AND v.starts_at<=moment AND (v.ends_at IS NULL OR moment<v.ends_at)))
 ) q;
 RETURN jsonb_build_object('cards',cards,'server_time',moment,'next_transition',transition);
END$function$;


CREATE OR REPLACE FUNCTION public.card_visibility_courtesy_catalog_v1(p_include boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare moment timestamptz:=clock_timestamp(); state jsonb; cards jsonb;
begin
 if p_include is distinct from true then return jsonb_build_object('cards','[]'::jsonb);end if;
 if auth.role() is distinct from 'service_role' and not coalesce(public.is_card_admin(),false)
 and not public.card_ops_catalog_is_public_v155() then raise exception '公開用カタログは準備中です' using errcode='42501';end if;
 state:=card_private.ops_admin_read_card_visibility_public_status_v150();
 select coalesce(jsonb_agg(c.card||coalesce(o.patch,'{}'::jsonb)||jsonb_build_object('_visibility',jsonb_build_object('image',false,'name',false,'details',false,'reason',v.reason,'until',v.ends_at,'courtesy_revealed',true)) order by c.id),'[]'::jsonb)
 into cards from public.card_catalog c
 join public.card_visibility_reviews v on v.card_id=c.id
 left join public.card_catalog_overrides o on o.card_id=c.id
 where v.state='approved' and v.starts_at<=moment and (v.ends_at IS NULL OR moment<v.ends_at)
 and v.reason in ('parallel','secret','prerelease')
 and (v.hide_image or v.hide_name or v.hide_details);
 return jsonb_build_object('cards',cards,'fingerprint',state->>'fingerprint','server_time',moment,'next_transition',state->'next_transition');
end $function$;


select card_private.catalog_warm_v24();
