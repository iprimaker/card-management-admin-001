// 新しい運営用DBのEdge Function「admin-databases」に配置。
const OPERATIONS_URL = "https://dwhlljqfredkiijrimwe.supabase.co";
const rpcNames: string[] = [
  "card_admin_users_fast_v1",
  "card_admin_users_qr_filtered",
  "card_admin_users_shared_filtered",
  "card_admin_users_sorted",
  "card_admin_users_filtered",
  "card_admin_users_detail",
  "card_admin_users_presence",
  "card_admin_users_with_verse",
  "card_admin_primagi_user_counts",
  "card_admin_usage",
  "card_admin_usage_details",
  "card_admin_database_traffic",
  "card_admin_contact_list",
  "card_admin_contact_summary",
  "card_admin_contact_delete",
  "card_admin_contact_status",
  "card_admin_contact_reply_list",
  "card_admin_contact_reply_save",
  "card_admin_contact_reply_delete",
  "card_admin_invitation_create",
  "card_admin_invitation_list",
  "card_admin_invitation_revoke",
  "card_admin_set_registration",
  "card_admin_set_registration_mode",
  "card_admin_registration_capacity_get",
  "card_admin_registration_capacity_save",
  "card_admin_set_maintenance",
  "card_admin_shard_config_v1",
  "card_admin_shard_config_save_v1",
  "card_qr_admin_limit",
  "card_qr_admin_user_limit",
  "card_qr_admin_user_list",
  "card_qr_admin_user_settings",
  "card_admin_delete_account",
  "card_ops_registration_status_v150",
  "card_qr_admin_global_settings_v150",
];
class GatewayError extends Error {
  constructor(
    public code: string,
    public status = 503,
    message = "接続・設定を確認してください。",
  ) {
    super(message);
  }
}
function registry() {
  let entries: any;
  try {
    entries = JSON.parse(Deno.env.get("REGISTRANT_DATABASES_JSON") || "[]");
  } catch {
    throw new GatewayError("REGISTRY_INVALID");
  }
  if (!Array.isArray(entries) || !entries.length || entries.length > 27)
    throw new GatewayError("REGISTRY_NOT_CONFIGURED");
  const keys = new Set(),
    urls = new Set();
  for (const row of entries) {
    let url: URL;
    try {
      url = new URL(row.url);
    } catch {
      throw new GatewayError("REGISTRY_INVALID");
    }
    if (
      !/^(main|[A-Z])$/.test(row.key) ||
      row.prefix !== (row.key === "main" ? "" : row.key) ||
      typeof row.label !== "string" ||
      row.label.length < 1 ||
      row.label.length > 50 ||
      url.protocol !== "https:" ||
      !/^[a-z0-9-]+\.supabase\.co$/.test(url.hostname) ||
      url.port ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      url.origin === OPERATIONS_URL ||
      keys.has(row.key) ||
      urls.has(url.origin) ||
      typeof row.serviceKey !== "string" ||
      !row.serviceKey ||
      row.serviceKey.startsWith("sb_publishable_") ||
      row.serviceKey !== row.serviceKey.trim()
    )
      throw new GatewayError("REGISTRY_INVALID");
    row.url = url.origin;
    keys.add(row.key);
    urls.add(row.url);
  }
  if (!keys.has("main")) throw new GatewayError("REGISTRY_MAIN_MISSING");
  return entries;
}
async function rpc(
  url: string,
  key: string,
  name: string,
  body: unknown,
  bearer?: string,
) {
  const headers: Record<string, string> = {
    apikey: key,
    "Content-Type": "application/json",
  };
  if (bearer) headers.Authorization = bearer;
  else if (!key.startsWith("sb_secret_"))
    headers.Authorization = "Bearer " + key;
  let response: Response;
  try {
    response = await fetch(url + "/rest/v1/rpc/" + name, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      redirect: "error",
      signal: AbortSignal.timeout(30000),
    });
  } catch {
    throw new GatewayError("NETWORK_OR_TIMEOUT");
  }
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    const code =
      typeof error.code === "string" && /^[A-Z0-9_]{3,24}$/.test(error.code)
        ? error.code
        : "RPC_FAILED";
    let message = "対象DBの処理を完了できませんでした。";
    if (["42501", "PGRST301", "PGRST303"].includes(code))
      message = "管理者認証・二段階認証・対象DBの実行権限を確認してください。";
    if (code === "23505")
      message =
        "処理済みの操作、または重複した登録です。状態を更新してください。";
    if (code === "40001")
      message = "情報が更新されました。再読み込みして確認してください。";
    if (
      ["22023", "P0001"].includes(code) &&
      typeof error.message === "string" &&
      error.message.length <= 300 &&
      /[ぁ-んァ-ン一-龥]/.test(error.message) &&
      !/sb_secret_|eyJ[A-Za-z0-9_-]{30}/.test(error.message)
    )
      message = error.message;
    throw new GatewayError(
      code,
      response.status === 401 || response.status === 403
        ? 403
        : code === "40001"
          ? 409
          : 400,
      message,
    );
  }
  return response.json();
}
function publicEntry(row: any) {
  return {
    key: row.key,
    prefix: row.prefix,
    label: row.label,
    project_ref: new URL(row.url).hostname.split(".")[0],
  };
}
Deno.serve(async (request: Request) => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
  const origin = request.headers.get("Origin");
  const allowed = (
    Deno.env.get("ALLOWED_ORIGINS") ||
    "https://iprimaker.github.io,http://127.0.0.1:5500,http://localhost:5500"
  )
    .split(",")
    .map((v) => v.trim());
  if (origin && !allowed.includes(origin))
    return new Response(null, { status: 403, headers });
  if (origin) headers["Access-Control-Allow-Origin"] = origin;
  headers["Access-Control-Allow-Headers"] =
    "authorization, apikey, content-type";
  headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204, headers });
  let step = "AUTH";
  try {
    if (request.method !== "POST") throw new GatewayError("POST_REQUIRED", 405);
    if (Deno.env.get("SUPABASE_URL") !== OPERATIONS_URL)
      throw new GatewayError("DEPLOY_ON_OPERATIONS_ONLY");
    const bearer = request.headers.get("Authorization") || "";
    if (!/^Bearer [A-Za-z0-9_.-]+$/.test(bearer) || bearer.length > 8192)
      throw new GatewayError("AUTH_REQUIRED", 401);
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    if (!key) throw new GatewayError("SERVER_KEY_NOT_CONFIGURED");
    const authorization = await rpc(
      OPERATIONS_URL,
      key,
      "card_ops_gateway_authorize_v148",
      {},
      bearer,
    );
    if (!/^[0-9a-f-]{36}$/i.test(authorization?.actor || ""))
      throw new GatewayError("AUTH_REQUIRED", 403);
    const raw = await request.text();
    if (raw.length > 32768) throw new GatewayError("INVALID_BODY", 400);
    let body: any;
    try {
      body = JSON.parse(raw || "{}");
    } catch {
      throw new GatewayError("INVALID_BODY", 400);
    }
    if (
      !body ||
      Array.isArray(body) ||
      typeof body !== "object" ||
      Object.keys(body).some(
        (k) =>
          ![
            "action",
            "database",
            "name",
            "args",
            "request_id",
            "view",
            "revisions",
            "targets",
          ].includes(k),
      )
    )
      throw new GatewayError("INVALID_BODY", 400);
    step = "REGISTRY";
    const entries = registry();

    if (body.action === "card_statistics_catalog" || body.action === "card_statistics_report") {
      if (authorization.enabled !== true) throw new GatewayError("GATEWAY_NOT_ACTIVE",403);
      if (Object.keys(body).some(k=>!["action","args"].includes(k)))
        throw new GatewayError("INVALID_BODY",400);
      if (body.action === "card_statistics_catalog") {
        if (body.args !== undefined) throw new GatewayError("INVALID_BODY",400);
        const data = await rpc(OPERATIONS_URL,key,"card_statistics_prepare_v1",{p_selector:null});
        return Response.json({success:true,version:"v150",data},{headers});
      }
      const args=body.args;
      if (!args || Array.isArray(args) || typeof args!=="object"
       || Object.keys(args).sort().join(",")!=="excluded,include_duplicates,minimum,rounds,series"
       || typeof args.series!=="string" || !Array.isArray(args.rounds) || args.rounds.length>30
       || !args.rounds.every((v:any)=>typeof v==="string"&&v.length<=200)
       || !Array.isArray(args.excluded)||args.excluded.length>30
       || !args.excluded.every((v:any)=>typeof v==="string"&&v.length<=200)
       || !Number.isInteger(args.minimum)||args.minimum<100||args.minimum>1000000
       || typeof args.include_duplicates!=="boolean")
        throw new GatewayError("INVALID_BODY",400);
      step="CARD_STATISTICS_PREPARE";
      const prepared=await rpc(OPERATIONS_URL,key,"card_statistics_prepare_v1",{p_selector:args});
      const cached=await rpc(OPERATIONS_URL,key,"card_statistics_cached_v1",{p_key:prepared.request_key});
      if(cached) return Response.json({success:true,version:"v150",data:cached},{headers});
      await rpc(OPERATIONS_URL,key,"card_statistics_rate_v1",{p_actor:authorization.actor});
      step="CARD_STATISTICS_AGGREGATE";
      const parts=[];
      // Each DB aggregates privately. Individual ownership rows never leave that DB.
      for(let start=0;start<entries.length;start+=2) {
        const group=await Promise.all(entries.slice(start,start+2).map(async (row:any)=>{
          const data=await rpc(row.url,row.serviceKey,"card_statistics_personal_v1",{
            p_expected_prefix:row.prefix,p_cards:prepared.cards,
            p_minimum:args.minimum,p_include_duplicates:args.include_duplicates
          });
          if(data.prefix!==row.prefix) throw new GatewayError("PREFIX_MISMATCH");
          return {...data,database:row.key};
        }));
        parts.push(...group);
      }
      const identifiers=new Set<string>();
      for(const part of parts)for(const id of Object.keys(part._privacy||{})){
        if(identifiers.has(id))throw new GatewayError("DUPLICATE_ACCOUNT",409,"登録者DB間で重複するアカウントを検出したため、集計を停止しました。");
        identifiers.add(id);
      }
      step="CARD_STATISTICS_RELEASE";
      // The release RPC performs cohort, per-rarity, and cross-result difference checks.
      // Only this sanitized release is returned; internal contribution digests stay server-side.
      const data=await rpc(OPERATIONS_URL,key,"card_statistics_publish_v1",{
        p_prepared:prepared,p_parts:parts
      });
      return Response.json({success:true,version:"v150",data},{headers});
    }

    if (body.action === "list")
      return Response.json(
        {
          success: true,
          version: "v150",
          fix_version: "v179",
          enabled: authorization.enabled === true,
          databases: entries.map(publicEntry),
        },
        { headers },
      );
    if (body.action === "probe") {
      const results = [];
      for (let start = 0; start < entries.length; start += 4) {
        const group = await Promise.all(
          entries.slice(start, start + 4).map(async (row: any) => {
            try {
              const data = await rpc(
                row.url,
                row.serviceKey,
                "card_ops_personal_admin_v148",
                {
                  p_actor: authorization.actor,
                  p_expected_prefix: row.prefix,
                  p_request: crypto.randomUUID(),
                  p_name: "__probe__",
                  p_args: {},
                },
              );
              if (data.prefix !== row.prefix)
                throw new GatewayError("PREFIX_MISMATCH");
              return { ...publicEntry(row), connected: true, ...data };
            } catch (error) {
              return {
                ...publicEntry(row),
                connected: false,
                error_code:
                  error instanceof GatewayError ? error.code : "PROBE_FAILED",
              };
            }
          }),
        );
        results.push(...group);
      }
      return Response.json(
        {
          success: results.every((r) => r.connected),
          version: "v150",
          fix_version: "v179",
          administrator_verified: true,
          user_admin_gateway_enabled: authorization.enabled === true,
          probe_only: true,
          databases: results,
        },
        { headers },
      );
    }
    // Preparation access is deliberately limited to fixed read operations.
    // Never accept an arbitrary RPC or forward the browser's object as RPC arguments.
    // v153: a fixed source-to-operations refresh. Existing administrator actions keep their v150 response contract.
    if (body.action === "common_delta") {
      if (Object.keys(body).some((k) => k !== "action"))
        throw new GatewayError("INVALID_BODY", 400);
      if (authorization.enabled !== true)
        throw new GatewayError("GATEWAY_NOT_ACTIVE", 403);
      const main = entries.find((row: any) => row.key === "main");
      if (!main || main.url !== "https://lwbzwxoilpwouwnjgsed.supabase.co")
        throw new GatewayError("PRIMARY_SOURCE_MISMATCH");
      step = "DELTA_EXPORT";
      const snapshot = await rpc(
        main.url,
        main.serviceKey,
        "card_ops_delta_export_v153",
        {},
      );
      step = "DELTA_APPLY";
      const result = await rpc(
        OPERATIONS_URL,
        key,
        "card_ops_delta_apply_v153",
        {
          p_actor: authorization.actor,
          p_package: snapshot,
        },
      );
      // A second export checks for edits made while this small copy was running.
      // If verification fails, report the committed apply honestly instead of implying rollback.
      let sourceStillCurrent = false,
        verificationComplete = false;
      try {
        const latest = await rpc(
          main.url,
          main.serviceKey,
          "card_ops_delta_export_v153",
          {},
        );
        sourceStillCurrent =
          latest.source_version === snapshot.source_version &&
          latest.tables?.length === 2 &&
          latest.tables.every(
            (row: any, i: number) =>
              row.table === snapshot.tables?.[i]?.table &&
              row.rows === snapshot.tables[i].rows &&
              row.checksum === snapshot.tables[i].checksum,
          );
        verificationComplete = true;
      } catch {
        /* Apply is already committed. Do not repeat the write automatically. */
      }
      return Response.json(
        {
          success: true,
          ...result,
          verification_complete: verificationComplete,
          source_still_current: sourceStillCurrent,
          common_writes_enabled: false,
          public_catalog_enabled: false,
        },
        { headers },
      );
    }
    if (body.action === "preview") {
      if (
        Object.keys(body).some(
          (k) => !["action", "database", "view", "args"].includes(k),
        ) ||
        typeof body.database !== "string" ||
        !["users", "usage"].includes(body.view)
      )
        throw new GatewayError("INVALID_BODY", 400);
      const row = entries.find((r: any) => r.key === body.database);
      if (!row) throw new GatewayError("UNKNOWN_DATABASE", 400);
      const args = body.args ?? {};
      if (
        !args ||
        Array.isArray(args) ||
        typeof args !== "object" ||
        Object.keys(args).some(
          (k) => !["offset", "limit", "query", "sort"].includes(k),
        )
      )
        throw new GatewayError("INVALID_BODY", 400);
      const offset = args.offset ?? 0,
        limit = args.limit ?? 50;
      const query = args.query ?? "",
        sort = args.sort ?? "newest";
      if (
        !Number.isInteger(offset) ||
        offset < 0 ||
        offset > 1000000 ||
        !Number.isInteger(limit) ||
        limit < 1 ||
        limit > 100 ||
        typeof query !== "string" ||
        query.length > 100 ||
        ![
          "newest",
          "oldest",
          "recent",
          "inactive",
          "cards_desc",
          "cards_asc",
          "verse_desc",
          "verse_asc",
        ].includes(sort) ||
        (body.view === "usage" && Object.keys(args).length)
      )
        throw new GatewayError("INVALID_BODY", 400);
      step = "TARGET_PREVIEW";
      const call = (name: string, values: unknown) =>
        rpc(row.url, row.serviceKey, "card_ops_personal_admin_v148", {
          p_actor: authorization.actor,
          p_expected_prefix: row.prefix,
          p_request: crypto.randomUUID(),
          p_name: name,
          p_args: values,
        });
      let data: any;
      if (body.view === "users") {
        // Prefixed login IDs are displayed externally; the source stores the 12-character ID.
        const localQuery =
          row.prefix &&
          new RegExp("^" + row.prefix + "[A-HJ-NP-Z0-9]{12}$", "i").test(
            query.trim(),
          )
            ? query.trim().slice(1)
            : query;
        const result = await call("card_admin_users_fast_v1", {
          p_offset: offset,
          p_limit: limit,
          p_query: localQuery,
          p_sort: sort,
          p_status: "all",
          p_share: "all",
          p_include_ownership: true,
        });
        if (
          !Array.isArray(result?.users) ||
          result.users.length > limit ||
          !result.users.every((u: any) => /^[0-9a-f-]{36}$/i.test(u.id))
        )
          throw new GatewayError("INVALID_RESPONSE");
        const counts = result.users.length
          ? await call("card_admin_primagi_user_counts", {
              p_users: result.users.map((u: any) => u.id),
            })
          : {};
        const fields = [
          "nickname",
          "created_at",
          "last_sign_in_at",
          "inactive_days",
          "presence_status",
          "aikatsu_count",
          "onegai_count",
          "himitsu_count",
          "other_count",
          "verse_onegai_parts",
          "verse_himitsu_parts",
          "verse_onegai_coordinates",
          "verse_himitsu_coordinates",
          "primagi_coordinates",
          "primagi_parts",
        ];
        data = {
          total: result.total,
          offset,
          limit,
          checked_at: result.checked_at,
          users: result.users.map((u: any) => {
            const value = { ...u, ...(counts?.[u.id] || {}) };
            const safe: Record<string, unknown> = {};
            for (const name of fields) safe[name] = value[name] ?? null;
            safe.album_id = u.album_id ? row.prefix + u.album_id : null;
            return safe;
          }),
        };
      } else {
        const result = await call("card_admin_usage", {});
        data = {};
        for (const name of [
          "measured_at",
          "database_bytes",
          "storage_bytes",
          "connections",
          "accounts",
          "cards",
          "ownership_records",
        ])
          data[name] = result?.[name] ?? null;
      }
      return Response.json(
        {
          success: true,
          version: "v150",
          fix_version: "v179",
          administrator_verified: true,
          read_only: true,
          user_admin_gateway_enabled: authorization.enabled === true,
          database: publicEntry(row),
          view: body.view,
          data,
        },
        { headers },
      );
    }
    if (body.action === "statistics" || body.action === "sync_state") {
      if (Object.keys(body).some((k) => k !== "action"))
        throw new GatewayError("INVALID_BODY", 400);
      if (authorization.enabled !== true)
        throw new GatewayError("GATEWAY_NOT_ACTIVE", 403);
      if (body.action === "sync_state") {
        const source = await rpc(
          OPERATIONS_URL,
          key,
          "card_minimal_manifest_v160",
          {},
        );
        const states = await Promise.all(
          entries.map(async (row: any) => {
            try {
              const target = await rpc(
                row.url,
                row.serviceKey,
                "card_minimal_target_status_v160",
                { p_expected_prefix: row.prefix },
              );
              return {
                database: row.key,
                synced:
                  target.ready === true &&
                  target.active === true &&
                  target.checksum === source.checksum &&
                  target.rows === source.rows,
              };
            } catch {
              return { database: row.key, synced: false };
            }
          }),
        );
        const latest = await rpc(
          OPERATIONS_URL,
          key,
          "card_minimal_manifest_v160",
          {},
        );
        const sourceCurrent =
          source.checksum === latest.checksum && source.rows === latest.rows;
        return Response.json(
          {
            success: true,
            version: "v150",
            fix_version: "v179",
            synced: sourceCurrent && states.every((s) => s.synced),
            states,
          },
          { headers },
        );
      }
      step = "STATISTICS";
      const catalog = await rpc(
        OPERATIONS_URL,
        key,
        "card_ops_statistics_v162",
        {},
        bearer,
      );
      const databases: any[] = [];
      for (let start = 0; start < entries.length; start += 4) {
        databases.push(
          ...(await Promise.all(
            entries.slice(start, start + 4).map(async (row: any) => {
              try {
                const data = await rpc(
                  row.url,
                  row.serviceKey,
                  "card_personal_statistics_v162",
                  { p_expected_prefix: row.prefix },
                );
                if (data.prefix !== row.prefix)
                  throw new GatewayError("PREFIX_MISMATCH");
                return {
                  key: row.key,
                  prefix: row.prefix,
                  label: row.label,
                  connected: true,
                  data,
                };
              } catch (error) {
                return {
                  key: row.key,
                  prefix: row.prefix,
                  label: row.label,
                  connected: false,
                  error_code:
                    error instanceof GatewayError
                      ? error.code
                      : "STATISTICS_FAILED",
                };
              }
            }),
          )),
        );
      }
      return Response.json(
        {
          success: true,
          version: "v150",
          fix_version: "v179",
          data: {
            catalog,
            databases,
            complete: databases.every((r) => r.connected),
            checked_at: new Date().toISOString(),
          },
        },
        { headers },
      );
    }
    if (body.action === "contacts" || body.action === "settings") {
      if (authorization.enabled !== true)
        throw new GatewayError("GATEWAY_NOT_ACTIVE", 403);
      const args = body.args ?? {};
      if (
        !args ||
        Array.isArray(args) ||
        typeof args !== "object" ||
        Object.keys(body).some(
          (k) =>
            ![
              "action",
              "database",
              "name",
              "args",
              "revisions",
              "targets",
            ].includes(k),
        )
      )
        throw new GatewayError("INVALID_BODY", 400);
      const call = (row: any, name: string, values: any = {}) =>
        rpc(row.url, row.serviceKey, "card_ops_personal_admin_v148", {
          p_actor: authorization.actor,
          p_expected_prefix: row.prefix,
          p_request: crypto.randomUUID(),
          p_name: name,
          p_args: values,
        });
      const each = async (rows: any[], work: (row: any) => Promise<any>) => {
        const results: any[] = [];
        for (let i = 0; i < rows.length; i += 4)
          results.push(...(await Promise.all(rows.slice(i, i + 4).map(work))));
        return results;
      };
      if (body.action === "contacts") {
        if (
          body.database !== undefined ||
          body.revisions !== undefined ||
          body.targets !== undefined
        )
          throw new GatewayError("INVALID_BODY", 400);
        const names = [
          "card_admin_contact_list",
          "card_admin_contact_summary",
          "card_admin_contact_status",
          "card_admin_contact_delete",
          "card_admin_contact_reply_list",
          "card_admin_contact_reply_save",
          "card_admin_contact_reply_delete",
        ];
        if (!names.includes(body.name))
          throw new GatewayError("INVALID_BODY", 400);
        const scoped = (value: any) => {
          const match =
            /^(main|[A-Z]):([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.exec(
              value || "",
            );
          const row = match && entries.find((r: any) => r.key === match[1]);
          if (!row)
            throw new GatewayError(
              "CONTACT_DATABASE_REQUIRED",
              400,
              "お問い合わせの一覧を更新してください。",
            );
          return { row, id: match![2] };
        };
        let data: any;
        if (body.name === "card_admin_contact_list") {
          if (
            Object.keys(args).some(
              (k) => !["p_cursor", "p_status"].includes(k),
            ) ||
            !["all", "new", "working", "done"].includes(args.p_status)
          )
            throw new GatewayError("INVALID_BODY", 400);
          const cursor = args.p_cursor;
          if (
            cursor != null &&
            (!cursor ||
              Array.isArray(cursor) ||
              typeof cursor !== "object" ||
              Object.keys(cursor).sort().join(",") !== "database,id,time" ||
              !entries.some((r: any) => r.key === cursor.database) ||
              !/^[0-9a-f-]{36}$/i.test(cursor.id || "") ||
              typeof cursor.time !== "string" ||
              !Number.isFinite(Date.parse(cursor.time)))
          )
            throw new GatewayError("INVALID_BODY", 400);
          const groups = await each(entries, async (row: any) => {
            const response = await call(row, "card_admin_contact_page_v179", {
              p_status: args.p_status,
              p_before_time: cursor?.time ?? null,
              p_before_id: cursor?.id ?? null,
              p_inclusive: !!cursor && row.key > cursor.database,
            });
            if (
              !Array.isArray(response?.messages) ||
              response.messages.length > 50
            )
              throw new GatewayError("INVALID_RESPONSE");
            return response.messages.map((m: any) => ({
              ...m,
              id: row.key + ":" + m.id,
              database: row.key,
              database_label: row.label,
              album_id:
                row.prefix && /^[A-HJ-NP-Z0-9]{12}$/.test(m.album_id || "")
                  ? row.prefix + m.album_id
                  : m.album_id,
            }));
          });
          const messages = groups
            .flat()
            .sort((a: any, b: any) => {
              // ISO timestamp strings preserve sub-millisecond precision; do not round through Date.
              const ta = String(a.created_at).replace("+00:00", "Z"),
                tb = String(b.created_at).replace("+00:00", "Z");
              const compareTime = (value: string) => {
                const m = /^(.*?)(?:\.(\d+))?Z$/.exec(value);
                return m
                  ? m[1] + "." + (m[2] || "").padEnd(6, "0") + "Z"
                  : value;
              };
              const at = compareTime(ta),
                bt = compareTime(tb);
              const ai = a.id.split(":")[1],
                bi = b.id.split(":")[1];
              return (
                (at < bt ? 1 : at > bt ? -1 : 0) ||
                (ai < bi ? 1 : ai > bi ? -1 : 0) ||
                (a.database < b.database ? -1 : a.database > b.database ? 1 : 0)
              );
            })
            .slice(0, 50);
          const last = messages.at(-1);
          data = {
            messages,
            next_cursor: last
              ? {
                  time: last.created_at,
                  id: last.id.split(":")[1],
                  database: last.database,
                }
              : null,
          };
        } else if (body.name === "card_admin_contact_summary") {
          if (Object.keys(args).length)
            throw new GatewayError("INVALID_BODY", 400);
          const all = await each(entries, (row: any) => call(row, body.name));
          if (
            !all.every(
              (r) => Number.isSafeInteger(r?.new_count) && r.new_count >= 0,
            )
          )
            throw new GatewayError("INVALID_RESPONSE");
          data = { new_count: all.reduce((n, r) => n + r.new_count, 0) };
        } else if (body.name === "card_admin_contact_reply_list") {
          if (
            Object.keys(args).join(",") !== "p_contact_ids" ||
            !Array.isArray(args.p_contact_ids) ||
            args.p_contact_ids.length > 50
          )
            throw new GatewayError("INVALID_BODY", 400);
          const ids = args.p_contact_ids.map(scoped);
          const rows = entries.filter((r: any) =>
            ids.some((v: any) => v.row.key === r.key),
          );
          data = (
            await each(rows, async (row: any) => {
              const replies = await call(row, body.name, {
                p_contact_ids: ids
                  .filter((v: any) => v.row.key === row.key)
                  .map((v: any) => v.id),
              });
              if (!Array.isArray(replies))
                throw new GatewayError("INVALID_RESPONSE");
              return replies.map((r: any) => ({
                ...r,
                contact_id: row.key + ":" + r.contact_id,
              }));
            })
          ).flat();
        } else {
          const key = body.name.includes("reply_") ? "p_contact_id" : "p_id";
          const target = scoped(args[key]);
          data = await call(target.row, body.name, {
            ...args,
            [key]: target.id,
          });
          if (data && typeof data === "object" && data.contact_id)
            data = {
              ...data,
              contact_id: target.row.key + ":" + data.contact_id,
            };
        }
        return Response.json(
          { success: true, version: "v150", fix_version: "v179", data },
          { headers },
        );
      }
      const rows =
        body.database === "all"
          ? entries
          : entries.filter((r: any) => r.key === body.database);
      if (!rows.length || typeof body.database !== "string")
        throw new GatewayError("UNKNOWN_DATABASE", 400);
      const writes = [
        "card_admin_set_maintenance",
        "card_admin_set_registration_mode",
        "card_admin_registration_capacity_save",
        "card_admin_cleanup_save_v179",
        "card_qr_admin_limit",
      ];
      if (body.name !== "load" && !writes.includes(body.name))
        throw new GatewayError("INVALID_BODY", 400);
      if (
        body.name !== "load" &&
        authorization.database_settings_enabled !== true
      )
        throw new GatewayError("SETTINGS_NOT_ENABLED", 409);
      if (
        body.name !== "load" &&
        (!Array.isArray(body.targets) ||
          body.targets.length !== rows.length ||
          new Set(body.targets).size !== rows.length ||
          !rows.every((r: any) => body.targets.includes(r.key)))
      )
        throw new GatewayError(
          "DATABASE_LIST_CHANGED",
          409,
          "登録者DBの一覧が変更されました。状態を更新してください。",
        );
      if (body.name === "load" && body.targets !== undefined)
        throw new GatewayError("INVALID_BODY", 400);
      const revisionRequired = [
        "card_admin_registration_capacity_save",
        "card_admin_cleanup_save_v179",
      ].includes(body.name);
      if (
        revisionRequired &&
        (!body.revisions ||
          Array.isArray(body.revisions) ||
          typeof body.revisions !== "object" ||
          !rows.every((r: any) =>
            Number.isSafeInteger(body.revisions[r.key]),
          ) ||
          Object.keys(body.revisions).some(
            (k) => !rows.some((r: any) => r.key === k),
          ))
      )
        throw new GatewayError("INVALID_REVISIONS", 400);
      if (!revisionRequired && body.revisions !== undefined)
        throw new GatewayError("INVALID_BODY", 400);
      if (body.name === "load" && Object.keys(args).length)
        throw new GatewayError("INVALID_BODY", 400);
      const allowedArgs: Record<string, string[]> = {
        card_admin_set_maintenance: ["p_enabled", "p_message", "p_ends_at"],
        card_admin_set_registration_mode: [
          "p_mode",
          "p_message",
          "p_database_limit_bytes",
        ],
        card_admin_registration_capacity_save: [
          "p_enabled",
          "p_window_minutes",
          "p_max_registrations",
        ],
        card_admin_cleanup_save_v179: ["p_enabled", "p_inactive_days"],
        card_qr_admin_limit: ["p_limit"],
      };
      if (
        body.name !== "load" &&
        Object.keys(args).sort().join(",") !==
          allowedArgs[body.name].slice().sort().join(",")
      )
        throw new GatewayError("INVALID_BODY", 400);
      // Results are independent commits. No automatic write retries or implicit rollback claims.
      const results = await each(rows, async (row: any) => {
        try {
          let data: any;
          if (body.name === "load") {
            const [usage, status, capacity, cleanup, qr] = await Promise.all([
              call(row, "card_admin_usage"),
              call(row, "card_ops_registration_status_v150"),
              call(row, "card_admin_registration_capacity_get"),
              call(row, "card_admin_cleanup_get_v179"),
              call(row, "card_qr_admin_global_settings_v150"),
            ]);
            data = { settings: usage.settings, status, capacity, cleanup, qr };
          } else
            data = await call(row, body.name, {
              ...args,
              ...(revisionRequired
                ? { p_revision: body.revisions[row.key] }
                : {}),
            });
          return { database: row.key, label: row.label, success: true, data };
        } catch (error) {
          return {
            database: row.key,
            label: row.label,
            success: false,
            error_code:
              error instanceof GatewayError ? error.code : "GATEWAY_FAILED",
            message:
              error instanceof GatewayError
                ? error.message
                : "処理結果を確認できません。状態を更新してください。",
          };
        }
      });
      return Response.json(
        {
          success: true,
          version: "v150",
          fix_version: "v179",
          complete: results.every((r) => r.success),
          results,
        },
        { headers },
      );
    }
    if (
      body.action !== "rpc" ||
      !rpcNames.includes(body.name) ||
      typeof body.database !== "string" ||
      !body.args ||
      Array.isArray(body.args) ||
      typeof body.args !== "object" ||
      (body.request_id !== undefined &&
        !/^[0-9a-f-]{36}$/i.test(body.request_id))
    )
      throw new GatewayError("INVALID_BODY", 400);
    if (authorization.enabled !== true)
      throw new GatewayError(
        "GATEWAY_NOT_ACTIVE",
        403,
        "管理画面の切替準備中です。接続確認のみ利用できます。",
      );
    if (
      [
        "card_admin_set_maintenance",
        "card_admin_set_registration",
        "card_admin_set_registration_mode",
        "card_admin_registration_capacity_save",
        "card_qr_admin_limit",
      ].includes(body.name) &&
      authorization.database_settings_enabled !== true
    )
      throw new GatewayError(
        "SETTINGS_NOT_ENABLED",
        409,
        "DB別設定の変更はまだ有効になっていません。",
      );
    const row = entries.find((r: any) => r.key === body.database);
    if (!row) throw new GatewayError("UNKNOWN_DATABASE", 400);
    step = "TARGET_RPC";
    const data = await rpc(
      row.url,
      row.serviceKey,
      "card_ops_personal_admin_v148",
      {
        p_actor: authorization.actor,
        p_expected_prefix: row.prefix,
        p_request: body.request_id || crypto.randomUUID(),
        p_name: body.name,
        p_args: body.args,
      },
    );
    return Response.json(
      {
        success: true,
        version: "v150",
        fix_version: "v179",
        database: row.key,
        data,
      },
      { headers },
    );
  } catch (error) {
    return Response.json(
      {
        success: false,
        version: "v150",
        fix_version: "v179",
        step,
        error_code:
          error instanceof GatewayError ? error.code : "GATEWAY_FAILED",
        message:
          error instanceof GatewayError
            ? error.message
            : "管理用DBへの接続を確認できませんでした。",
      },
      { status: error instanceof GatewayError ? error.status : 503, headers },
    );
  }
});

