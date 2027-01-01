/* ===== diagnostics.js ===== */
try {
const CARD_ERROR_OPERATIONS_V180 = [
  "admin_gateway",
  "auth_logout",
  "auth_refresh",
  "auth_signup",
  "auth_token",
  "bulk_partial",
  "camera",
  "card_account_presence_touch",
  "card_admin_catalog_delete_v1",
  "card_admin_catalog_delete_v2",
  "card_admin_cleanup_save_v179",
  "card_admin_contact_",
  "card_admin_contact_delete",
  "card_admin_contact_list",
  "card_admin_contact_reply_delete",
  "card_admin_contact_reply_list",
  "card_admin_contact_reply_save",
  "card_admin_contact_status",
  "card_admin_contact_summary",
  "card_admin_database_traffic",
  "card_admin_delete_account",
  "card_admin_error_records_v180",
  "card_admin_guest_browse_save",
  "card_admin_import_cards",
  "card_admin_import_history",
  "card_admin_invitation_create",
  "card_admin_invitation_list",
  "card_admin_invitation_revoke",
  "card_admin_log",
  "card_admin_mfa_identity",
  "card_admin_pending_cards",
  "card_admin_primagi_user_counts",
  "card_admin_publish_pending",
  "card_admin_registration_capacity_get",
  "card_admin_registration_capacity_save",
  "card_admin_save_pending",
  "card_admin_set_maintenance",
  "card_admin_set_registration",
  "card_admin_set_registration_mode",
  "card_admin_shard_config_save_v1",
  "card_admin_shard_config_v1",
  "card_admin_usage",
  "card_admin_usage_details",
  "card_admin_users_",
  "card_admin_users_detail",
  "card_admin_users_fast_v1",
  "card_admin_users_filtered",
  "card_admin_users_presence",
  "card_admin_users_qr_filtered",
  "card_admin_users_shared_filtered",
  "card_admin_users_sorted",
  "card_admin_users_with_verse",
  "card_admin_verse_create_v1",
  "card_admin_verse_history",
  "card_admin_verse_list",
  "card_admin_verse_save",
  "card_album_change_quantity",
  "card_quantity_operation_status_v24",
  "card_album_change_quantity_once",
  "card_album_clear_quantity",
  "card_album_clear_quantity_once",
  "card_album_command_execute",
  "card_album_command_prepare",
  "card_album_delete_self",
  "card_album_display_load",
  "card_album_display_save",
  "card_album_ids",
  "card_album_invitation_claim",
  "card_album_list_text_preferences",
  "card_album_login_identifier",
  "card_album_maintenance_warning_schedule",
  "card_album_my_id",
  "card_album_ownership_image_settings",
  "card_album_registration_feed",
  "card_album_registration_status_v3",
  "card_album_reservation_v1",
  "card_album_reset_records",
  "card_album_set_favorite",
  "card_album_set_records",
  "card_album_set_trade_priority",
  "card_album_shard_status_v1",
  "card_album_share_delete",
  "card_album_share_issue",
  "card_album_share_notify",
  "card_album_site_status",
  "card_album_share_read",
  "card_album_share_restore",
  "card_album_share_set_scope",
  "card_album_share_set_series",
  "card_album_share_settings",
  "card_album_shares",
  "card_album_touch_activity",
  "card_all_change_quantity",
  "card_all_change_quantity_once",
  "card_all_favorites",
  "card_all_ownership",
  "card_all_set_favorite",
  "card_announcements",
  "card_catalog",
  "card_catalog_overrides",
  "card_catalog_revision",
  "card_contact_replies",
  "card_contact_submit",
  "card_contacts",
  "card_favorites",
  "card_guest_browse_status",
  "card_id",
  "card_metadata_notes",
  "card_ops_registration_status_v150",
  "card_ownership",
  "card_personal_metadata",
  "card_primagi_catalog_counts",
  "card_private_qr",
  "card_qr_admin_global_settings_v150",
  "card_qr_admin_limit",
  "card_qr_admin_user_limit",
  "card_qr_admin_user_list",
  "card_qr_admin_user_settings",
  "card_qr_delete",
  "card_qr_delete_all",
  "card_qr_limit_notices",
  "card_qr_list",
  "card_qr_registered_list",
  "card_qr_save",
  "card_qr_status",
  "card_save_code_add",
  "card_save_code_birthday",
  "card_save_code_delete",
  "card_save_code_list",
  "card_save_codes",
  "card_trade_requests",
  "card_verse_catalog_cached",
  "card_verse_catalog_family_cached",
  "card_verse_catalog_related_count",
  "card_verse_change_quantity",
  "card_verse_change_quantity_once",
  "card_verse_coordinate_ownership",
  "card_verse_coordinates",
  "card_verse_favorites",
  "card_verse_my_inventory",
  "card_verse_ownership",
  "card_verse_parts",
  "card_verse_set_favorite",
  "card_visibility_display_catalog",
  "card_visibility_public_status",
  "file_load",
  "image_export",
  "other",
  "runtime",
  "share",
  "storage",
];
/* Failure receipts only. No error messages, request bodies, URLs or credentials are stored. */
(() => {
  "use strict";
  if (window.CARD_DIAGNOSTICS) return;
  const operations = new Set(CARD_ERROR_OPERATIONS_V180);
  const readRPCs = new Set([
    "card_quantity_operation_status_v24",
    "card_visibility_display_catalog",
    "card_album_maintenance_warning_schedule",
    "card_album_share_read",
    "card_album_login_identifier",
    "card_album_registration_status_v3",
    "card_album_shard_status_v1",
    "card_admin_maintenance_warning_save",
  "card_album_archive_summary_v181",
  "card_ops_admin_runtime_status_v147",
  "card_visibility_admin_save",
  "card_visibility_admin_state",
  "is_card_admin",
]);
  let leavingPage = false;
  window.addEventListener("pagehide", () => { leavingPage = true; });
  window.addEventListener("pageshow", () => { leavingPage = false; });
  const OPS = "https://dwhlljqfredkiijrimwe.supabase.co";
  const relays = new Map([
    ["main", ["https://lwbzwxoilpwouwnjgsed.supabase.co", "sb_publishable_jlUX1NvdSld0LhweVMuUBg_nKQZ_xPG"]],
    ["A", ["https://jalviddujtkkjniawytl.supabase.co", "sb_publishable_Q2Mvjn5JCjvA3ilgU1sSDQ_ZshVcevN"]],
    ["operations", [OPS, "sb_publishable_DI0p9r9UnHDZXryphpWCxg_ZhO8Bc8u"]],
  ]);
  const nativeFetch = window.fetch.bind(window),
    seen = new Map(),
    recent = [];
  const names = new Set([
    "Error",
    "TypeError",
    "SyntaxError",
    "AbortError",
    "TimeoutError",
    "NotAllowedError",
    "NotFoundError",
    "QuotaExceededError",
    "SecurityError",
    "AuthApiError",
    "AuthRetryableFetchError",
  ]);
  const upstreams = new Set([
    "invalid_credentials",
    "user_banned",
    "email_not_confirmed",
    "unexpected_failure",
    "over_request_rate_limit",
    "over_email_send_rate_limit",
    "session_expired",
    "session_not_found",
    "user_not_found",
    "refresh_token_not_found",
    "refresh_token_already_used",
    "PGRST301",
    "PGRST302",
    "PGRST303",
    "PGRST202",
    "PGRST204",
    "PGRST000",
    "PGRST001",
    "PGRST002",
    "42501",
    "40001",
    "23505",
    "23503",
    "22023",
    "42P01",
    "42703",
    "57014",
    "PT503",
    "53300",
    "57P01",
  ]);
  let perMinute = 0,
    minute = 0;
  function transportException(error, signal) {
    if (signal?.aborted) {
      return signal.reason?.name === "TimeoutError" ? "TimeoutError" : "AbortError";
    }
    if (error?.name === "AbortError" || error?.name === "TimeoutError") return error.name;
    if (/^Request was aborted \(/i.test(error?.hint || "") ||
        /^AbortError:/i.test(error?.message || "")) return "AbortError";
    if (/^TimeoutError:/i.test(error?.message || "")) return "TimeoutError";
    if (/^(?:TypeError: )?(?:Failed to fetch|Load failed|NetworkError|Network request failed)/i.test(error?.message || ""))
      return "TypeError";
    return "";
  }
  const receiptPattern = /\bE-[A-F0-9]{24}\b/;
  function credentials(error) {
    return (
      error?.code === "invalid_credentials" ||
      /Invalid login credentials|ID(?:または|か)パスワードが(?:異なります|正しくありません)/i.test(
        typeof error === "string" ? error : error?.message || "",
      )
    );
  }
  function tokenClaims(bearer, source) {
    if (!/^Bearer eyJ[A-Za-z0-9_.-]{10,8189}$/.test(bearer)) return null;
    try {
      const claims = JSON.parse(atob(bearer.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
      const url = relays.get(source)?.[0];
      return url && claims.iss === url + "/auth/v1" && claims.role === "authenticated" ? claims : null;
    } catch {
      return null;
    }
  }
  function identity(context) {
    const cfg = window.APP_CONFIG || {};
    const host = window.CARD_SHARE_HOST || window.CARD_CONTACT_HOST || window.CARD_VISIBILITY_ADMIN_HOST;
    const session = host?.session?.();
    const selected = cfg.operationsAdmin ? "operations" : window.CARD_DB?.key || "main";
    const requestBearer = context.bearer || "";
    const requestClaims = tokenClaims(requestBearer, context.target);
    // A request token can only return to its own project's relay.
    if (requestClaims && (context.target !== "operations" || cfg.operationsAdmin)) {
      return { database: context.target, bearer: requestBearer, scope: requestClaims.sub || "anonymous" };
    }
    const bearer = session?.access_token ? "Bearer " + session.access_token : "";
    return {
      database: selected,
      bearer: tokenClaims(bearer, selected) ? bearer : "",
      scope: session?.user?.id || "anonymous",
    };
  }
  function target(url) {
    if (url.origin === OPS) return "operations";
    if (url.origin === "https://lwbzwxoilpwouwnjgsed.supabase.co")
      return "main";
    if (url.origin === window.APP_CONFIG?.supabaseUrl)
      return window.CARD_DB?.key || "main";
    if (url.origin === "https://jalviddujtkkjniawytl.supabase.co") return "A";
    return "unknown";
  }
  function getReceipt() {
    const b = new Uint8Array(12);
    crypto.getRandomValues(b);
    return (
      "E-" +
      Array.from(b, (n) => n.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase()
    );
  }
  const assetPattern =
    /^asset_(app|album|db_shards|common|public|contact|account_tools|image_export|image_share|qr_tools|qr_encoder|list|login|archive|qr|admin|admin_errors|admin_operations|admin_shards|operations_connection|private_qr_admin)_(js|css)_l[0-9]{1,7}_c[0-9]{1,7}$/;
  const allowedOperation = (value) =>
    operations.has(value) || assetPattern.test(value || "");
  function assetOperation(path, line = 0, column = 0) {
    try {
      const name = new URL(path, location.href).pathname
        .split("/")
        .at(-1)
        .replace(/[-.]/g, "_");
      const value =
        "asset_" +
        name +
        "_l" +
        Math.max(0, Math.min(9999999, Number(line) || 0)) +
        "_c" +
        Math.max(0, Math.min(9999999, Number(column) || 0));
      return assetPattern.test(value) ? value : "runtime";
    } catch {
      return "runtime";
    }
  }
  function sendReport(record, who) {
    const relay = relays.get(who.database);
    if (!relay) return;
    const currentMinute = Math.floor(Date.now() / 60000);
    if (currentMinute !== minute) {
      minute = currentMinute;
      perMinute = 0;
    }
    if (++perMinute > 10) return;
    const [url, key] = relay;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 22000);
    void nativeFetch(url + "/functions/v1/error-report-relay", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        ...(who.bearer ? { Authorization: who.bearer } : {}),
      },
      body: JSON.stringify({ report: record }),
      signal: controller.signal,
      credentials: "omit",
      cache: "no-store",
      keepalive: true,
      redirect: "error",
    })
      .then(response => response.body?.cancel().catch(() => {}))
      .catch(() => {})
      .finally(() => clearTimeout(timer));
  }
  function flush(entry) {
    clearTimeout(entry.timer);
    entry.timer = null;
    if (!entry.dirty) return;
    entry.dirty = false;
    sendReport(entry.record, entry.who);
  }
  function changed(entry) {
    entry.dirty = true;
    if (!entry.timer) entry.timer = setTimeout(() => flush(entry), 60000);
  }
  function retryOutcome(receipt, count, outcome) {
    if (!["recovered", "failed"].includes(outcome)) return;
    const entry = [...seen.values()].find(item => item.receipt === receipt);
    if (!entry) return;
    entry.record.telemetry.retry_count = Math.max(0, Math.min(3, count | 0));
    entry.record.telemetry.retry_outcome = outcome;
    changed(entry);
  }
  window.addEventListener("pagehide", () => { for (const entry of seen.values()) flush(entry); });
  function report(error, context = {}) {
    try {
      if (
        credentials(error) ||
        window.CARD_ERROR?.isExpected?.(error) ||
        error?.message === "CARD_ALBUM_MAINTENANCE"
      )
        return null;
      const existing = receiptPattern.exec(
        typeof error === "string" ? error : error?.card_receipt || error?.message || "",
      );
      if (existing) return existing[0];
      if (transportException(error, context.signal) === "AbortError") return null;
      const who = identity(context);
      const up = upstreams.has(error?.code) ? error.code : "",
        status = Number(
          error?.status || error?.statusCode || context.status || 0,
        );
      const exception = names.has(error?.name)
        ? error.name
        : error?.name
          ? "other"
          : "";
      const candidates = [
        ...new Set(
          recent
            .filter(
              (r) =>
                Date.now() - r.time < 10000 &&
                r.scope === who.scope &&
                r.database === who.database &&
                (!up || r.upstream === up) &&
                (!status || r.status === status),
            )
            .map((r) => r.receipt),
        ),
      ];
      if (!context.operation && candidates.length === 1 && (up || status)) {
        return candidates[0];
      }
      const operation = allowedOperation(context.operation)
        ? context.operation
        : "other";
      const stage = [
        "request",
        "response",
        "feedback",
        "runtime",
        "resource",
        "share",
        "camera",
        "image",
        "storage",
      ].includes(context.stage)
        ? context.stage
        : "feedback";
      const record = {
        operation,
        stage,
        status:
          Number.isInteger(status) && status >= 0 && status <= 599 ? status : 0,
        upstream: up,
        exception,
        version: /^v[0-9]{1,5}(?:-?r[0-9]{1,5})?$/.test(window.CARD_BUILD || "")
          ? window.CARD_BUILD : window.CARD_BUILD,
        target_database: context.target || "unknown",
      };
      // Timing and network state must not split the same failure into separate groups.
      const dedup = JSON.stringify([who.database, who.scope, record]);
      const telemetry = context.telemetry || {};
      record.telemetry = {
        duration_ms: Math.max(0, Math.min(3600000, Math.round(Number(telemetry.duration_ms) || 0))),
        timeout_ms: Math.max(0, Math.min(3600000, Number(telemetry.timeout_ms) || 0)),
        online: navigator.onLine !== false,
        visibility: document.hidden ? "hidden" : "visible",
        operation_kind: ["read", "write", "auth", "static"].includes(telemetry.operation_kind) ? telemetry.operation_kind : stage === "resource" ? "static" : "unknown",
        abort_reason: ["timeout", "superseded", "cancelled"].includes(telemetry.abort_reason) ? telemetry.abort_reason : "none",
        client_request_id: /^[0-9a-f-]{36}$/i.test(telemetry.client_request_id || "") ? telemetry.client_request_id : "",
        server_request_id: /^[A-Za-z0-9_-]{1,128}$/.test(telemetry.server_request_id || "") ? telemetry.server_request_id : "",
        operation_id: /^[0-9a-f-]{36}$/i.test(telemetry.operation_id || "") ? telemetry.operation_id : "",
        save_outcome: telemetry.operation_kind === "write" ? "unconfirmed" : "not_applicable",
        first_seen: new Date().toISOString(), last_seen: new Date().toISOString(),
        occurrences: 1, retry_count: 0, retry_outcome: "not_retried",
      };
      if (context.stage === "response" && !status) {
        const request = [...recent].reverse().find(r => Date.now() - r.time < 10000 &&
          r.scope === who.scope && r.database === who.database && r.operation === operation &&
          r.target_database === record.target_database && r.stage === "request");
        if (request) return request.receipt;
      }
      const previous = seen.get(dedup);
      if (previous && Date.now() - previous.time < 60000) {
        previous.record.telemetry.occurrences = Math.min(10000, previous.record.telemetry.occurrences + 1);
        previous.record.telemetry.last_seen = new Date().toISOString();
        changed(previous);
        return previous.receipt;
      }
      const receipt = getReceipt();
      record.receipt = receipt;
      seen.set(dedup, { receipt, time: Date.now(), record, who, dirty: false, timer: null });
      if (seen.size > 100) seen.delete(seen.keys().next().value);
      recent.push({
        ...record,
        scope: who.scope,
        database: who.database,
        time: Date.now(),
      });
      if (recent.length > 30) recent.shift();
      const entry = seen.get(dedup);
      entry.record = record;
      entry.who = who;
      sendReport(record, who);
      return receipt;
    } catch {
      return null;
    }
  }
  function feedback(error) {
    if (credentials(error) || window.CARD_ERROR?.isExpected?.(error))
      return null;
    const text = typeof error === "string" ? error : error?.message || "";
    const existing = receiptPattern.exec(error?.card_receipt || text);
    if (existing) return existing[0];
    if (
      typeof error === "string" && !/画像|image|canvas|blob|カメラ|camera|localStorage|sessionStorage/.test(text)
    )
      return null;
    const stage = /画像|image|canvas|blob/i.test(text)
      ? "image"
      : /カメラ|camera/i.test(text)
        ? "camera"
        : /localStorage|sessionStorage|保存機能/.test(text)
          ? "storage"
          : "feedback";
    return report(error, { stage });
  }
  async function smallError(response) {
    const clone = response.clone(),
      reader = clone.body?.getReader();
    if (!reader) return null;
    let text = "",
      size = 0;
    const decoder = new TextDecoder();
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 8192) {
          void reader.cancel();
          return null;
        }
        text += decoder.decode(value, { stream: true });
      }
      const data = JSON.parse(text);
      return data && typeof data === "object" && !Array.isArray(data)
        ? data
        : null;
    } catch {
      return null;
    }
  }
  window.fetch = async function (input, options = {}) {
    let url,
      operation = "",
      bearer = "";
    try {
      url = new URL(
        typeof input === "string" || input instanceof URL ? input : input.url,
        location.href,
      );
      if (
        url.protocol !== "https:" ||
        !/^[a-z0-9-]+\.supabase\.co$/.test(url.hostname) ||
        /\/error-report(?:-relay)?$/.test(url.pathname)
      )
        return nativeFetch(input, options);
      const last = url.pathname.split("/").at(-1);
      if (url.pathname.startsWith("/auth/v1/"))
        operation =
          last === "token"
            ? url.searchParams.get("grant_type") === "refresh_token"
              ? "auth_refresh"
              : "auth_token"
            : last === "signup"
              ? "auth_signup"
              : last === "logout"
                ? "auth_logout"
                : "other";
      else if (url.pathname.includes("/functions/v1/"))
        operation = last === "admin-databases" ? "admin_gateway" : "other";
      else if (url.pathname.startsWith("/rest/v1/"))
        operation = operations.has(last) ? last : "other";
      else return nativeFetch(input, options);
      bearer =
        new Headers(
          options.headers ||
            (typeof input === "object" ? input.headers : undefined),
        ).get("Authorization") || "";
    } catch {
      return nativeFetch(input, options);
    }
    const began = performance.now();
    let operationID = "";
    try {
      if (typeof options.body === "string" && operation.endsWith("_once"))
        operationID = JSON.parse(options.body).p_operation_id || "";
    } catch {}
    const clientRequestID = crypto.randomUUID();
    const method = (options.method || (input instanceof Request ? input.method : "GET")).toUpperCase();
    const isRead = method === "GET" || method === "HEAD" ||
      (url.pathname.startsWith("/rest/v1/rpc/") && (readRPCs.has(operation) ||
        /(?:_list|_status|_load|_count|_counts|_cached|_my_inventory|_my_id|_ownership|_favorites|_trade_requests)$/.test(operation)));
    const signal = options.signal ?? (input instanceof Request ? input.signal : null);
    const telemetry = (response) => ({
      duration_ms: performance.now() - began,
      timeout_ms: window.CARD_NETWORK?.timeoutFor(signal) || Number(signal?.reason?.timeoutMs) || 0,
      operation_kind: url.pathname.startsWith("/auth/v1/") ? "auth" : isRead ? "read" : "write",
      operation_id: operationID,
      abort_reason: signal?.aborted ? (signal.reason?.name === "TimeoutError" ? "timeout" :
        signal.reason?.message === "CardAlbumSuperseded" ? "superseded" : "cancelled") : "none",
      client_request_id: clientRequestID,
      server_request_id: response?.headers.get("sb-request-id") || response?.headers.get("x-request-id") || "",
    });
    try {
      const response = await nativeFetch(input, options);
      try {
        if (!response.ok) {
          const data = await smallError(response);
          const rawCode = data?.code || data?.error_code || data?.error;
          const code = upstreams.has(rawCode) ? rawCode : "";
          if (
            code === "invalid_credentials" ||
            data?.message === "Invalid login credentials" ||
            data?.error_description === "Invalid login credentials" ||
            data?.message === "CARD_ALBUM_MAINTENANCE" ||
            window.CARD_ERROR?.isExpected?.(data)
          )
            return response;
          const originalReceipt = receiptPattern.exec(data?.card_receipt || data?.message || "")?.[0];
          const receipt = originalReceipt || report(
            { code, status: response.status },
            { operation, stage: "response", target: target(url), bearer, telemetry: telemetry(response) },
          );
          if (data && receipt) {
            const headers = new Headers(response.headers);
            headers.delete("Content-Length");
            headers.delete("Content-Encoding");
            headers.set("Content-Type", "application/json");
            const message =
              "操作を完了できませんでした。 エラーコード：" + receipt;
            return new Response(
              JSON.stringify({
                code: code || "other",
                error_code: code || "other",
                error: code || "other",
                message,
                msg: message,
                error_description: message,
                details: null,
                hint: null,
                card_receipt: receipt,
                card_auth_invalid: response.status === 401 || (code === "42501" &&
                  ["認証が必要です", "認証セッションが無効です"].includes(String(data.message || "").trim())),
              }),
              {
                status: response.status,
                statusText: response.statusText,
                headers,
              },
            );
          }
        }
      } catch {
        /* Reporting must never replace a valid fetch response with an exception. */
      }
      return response;
    } catch (error) {
      const name = transportException(error, signal) || error?.name;
      if (name !== "AbortError" && (!leavingPage || name === "TimeoutError")) {
        const receipt = report({ name, code: error?.code }, {
          operation,
          stage: "request",
          target: target(url),
          bearer,
          signal,
          telemetry: telemetry(),
        });
        try { if (receipt && error) error.card_receipt = receipt; } catch {}
      }
      throw error;
    }
  };
  window.addEventListener("unhandledrejection", (e) => {
    if (e.reason?.name !== "AbortError")
      report(e.reason, { operation: "runtime", stage: "runtime" });
  });
  window.addEventListener(
    "error",
    (e) => {
      if (e.target && ["SCRIPT", "LINK"].includes(e.target.tagName))
        report(null, {
          operation: assetOperation(e.target.src || e.target.href),
          stage: "resource",
        });
      else if (e.error)
        report(e.error, {
          operation: assetOperation(e.filename, e.lineno, e.colno),
          stage: "runtime",
        });
    },
    true,
  );
  const clients = new WeakMap(),
    queries = new WeakMap();
  function wrapQuery(query, operation, origin) {
    if (!query || typeof query.then !== "function") return query;
    if (queries.has(query)) return queries.get(query);
    let flight;
    const run = () => {
      const began = performance.now();
      const clientRequestID = crypto.randomUUID();
      return (flight ||= Promise.resolve(query).then((result) => {
        if (
          !result?.error ||
          receiptPattern.test(result.error.card_receipt || result.error.message || "") ||
          (leavingPage && result.status === 0 && transportException(result.error, query.signal) !== "TimeoutError") ||
          transportException(result.error, query.signal) === "AbortError" ||
          credentials(result.error) ||
          result.error.message === "CARD_ALBUM_MAINTENANCE"
        )
          return result;
        const name = result.status === 0
          ? transportException(result.error, query.signal)
          : "";
        const receipt = report(name ? { ...result.error, name } : result.error, {
          status: result.status,
          operation,
          stage: "response",
          signal: query.signal,
          target: target(new URL(query.url || origin)),
          telemetry: {
            duration_ms: performance.now() - began,
            timeout_ms: window.CARD_NETWORK?.timeoutFor(query.signal) || 0,
            client_request_id: clientRequestID,
            operation_kind: readRPCs.has(operation) ||
              /(?:_list|_status|_load|_count|_counts|_cached|_my_inventory|_my_id|_ownership|_favorites|_trade_requests)$/.test(operation) ? "read" : "write",
          },
        });
        if (!receipt) return result;
        return {
          ...result,
          error: {
            ...result.error,
            message: "操作を完了できませんでした。 エラーコード：" + receipt,
            details: null,
            hint: null,
            card_receipt: receipt,
          },
        };
      }));
    };
    const proxy = new Proxy(query, {
      get(object, key) {
        if (key === "then") return (yes, no) => run().then(yes, no);
        if (key === "catch") return (no) => run().catch(no);
        if (key === "finally") return (done) => run().finally(done);
        const value = object[key];
        return typeof value === "function"
          ? (...args) => wrapQuery(value.apply(object, args), operation, origin)
          : value;
      },
    });
    queries.set(query, proxy);
    return proxy;
  }
  function wrapClient(client, origin) {
    if (clients.has(client)) return clients.get(client);
    const proxy = new Proxy(client, {
      get(object, key) {
        if (key === "rpc")
          return (name, ...args) =>
            wrapQuery(
              object.rpc(name, ...args),
              operations.has(name) ? name : "other",
              origin,
            );
        if (key === "from")
          return (name) => {
            const builder = object.from(name);
            // Routed catalog builders expose a frozen, read-only select method.
            // A facade avoids Proxy invariants on non-configurable properties.
            return new Proxy(Object.create(null), {
              get(_facade, method) {
                const table = builder;
                const value = table[method];
                return typeof value === "function"
                  ? (...args) =>
                      wrapQuery(
                        value.apply(table, args),
                        operations.has(name) ? name : "other",
                        origin,
                      )
                  : value;
              },
            });
          };
        const value = object[key];
        return typeof value === "function" ? value.bind(object) : value;
      },
    });
    clients.set(client, proxy);
    return proxy;
  }
  function quantityOutcome(id, outcome) {
    if (!["saved", "not_saved", "unconfirmed"].includes(outcome)) return;
    for (const entry of seen.values()) {
      if (entry.record.telemetry.operation_id !== id) continue;
      entry.record.telemetry.save_outcome = outcome;
      changed(entry);
    }
  }
  window.CARD_DIAGNOSTICS = Object.freeze({ report, feedback, wrapClient, retryOutcome, quantityOutcome });
})();

} catch (error) { setTimeout(() => { throw error; }, 0); }

/* ===== config.js ===== */
try {
window.APP_CONFIG = Object.freeze({
  supabaseUrl: "https://dwhlljqfredkiijrimwe.supabase.co",
  supabaseKey: "sb_publishable_DI0p9r9UnHDZXryphpWCxg_ZhO8Bc8u",
  publicSiteUrl: "https://iprimaker.github.io/card-management/",
  operationsAdmin: true,
});
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== catalog-cache.js ===== */
try {
/* Administrator-only, memory-only catalog cache for the operations connection. */
(() => {
  "use strict";
  let snapshot = null;
  let flight = null;
  let epoch = 0;
  async function rows(db, table, columns, key) {
    const result = [];
    for (let offset = 0; ; offset += 500) {
      const { data, error } = await db.from(table).select(columns).order(key).range(offset, offset + 499);
      if (error) throw error;
      if (!Array.isArray(data)) throw Error("カタログの応答を確認できません。");
      result.push(...data);
      if (data.length < 500) return result;
    }
  }
  function invalidate() {
    epoch++;
    snapshot = null;
    flight = null;
  }
  async function load(db) {
    if (snapshot) return snapshot;
    if (flight) return flight;
    const atEpoch = epoch;
    const work = (async () => {
      const values = await Promise.all([
        rows(db, "card_catalog", "id,card", "id"),
        rows(db, "card_catalog_overrides", "card_id,patch", "card_id"),
        db.from("card_catalog_revision").select("version,updated_at").eq("id", 1).single(),
      ]);
      if (values[2].error) throw values[2].error;
      if (atEpoch !== epoch) throw Error("カタログの状態が変更されました。更新してください。");
      snapshot = { cards: values[0].map((row) => ({ ...row.card, id: row.id })), overrides: values[1], state: values[2].data };
      return snapshot;
    })();
    flight = work;
    try {
      return await work;
    } finally {
      if (flight === work) flight = null;
    }
  }
  document.addEventListener("admin-session-reset", invalidate);
  window.PUBLIC_CATALOG_CACHE = Object.freeze({ load, invalidate, peek: () => snapshot });
})();
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== primagi.js ===== */
try {
/* Only official public item images use the existing image conversion service.
   Private QR data, names, ownership and authentication are never sent. */
(() => {
  "use strict";
  const isOfficial = url => url.protocol === "https:" &&
    url.hostname === "www.takaratomy-arts.co.jp" && !url.username && !url.password &&
    url.pathname.startsWith("/specials/primagi/assets/images/item/") &&
    [...url.searchParams.keys()].every(key => ["p", "q", "v"].includes(key));
  function image(value, width = 420) {
    if (!value) return "";
    try {
      const source = new URL(value, location.href);
      if (!isOfficial(source)) return value;
      const proxy = new URL("https://wsrv.nl/");
      proxy.search = new URLSearchParams({url:source.href,w:String(width),fit:"inside",we:"",output:"webp",q:"82"});
      return proxy.href;
    } catch { return value; }
  }
  window.CARD_PRIMAGI = Object.freeze({ image });
  function fallback(img) {
    if (!(img instanceof HTMLImageElement) || img.dataset.primagiFallback) return;
    try {
      const proxy = new URL(img.src);
      if (proxy.origin !== "https://wsrv.nl") return;
      const source = new URL(proxy.searchParams.get("url"));
      if (!isOfficial(source)) return;
      img.dataset.primagiFallback = "true";
      img.src = source.href;
    } catch {}
  }
  document.addEventListener("error", event => fallback(event.target), true);
  document.querySelectorAll("img").forEach(img => { if (img.complete && !img.naturalWidth) fallback(img); });
})();
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== admin-workflow.js ===== */
try {
/* 管理画面のセッション境界・日時・フォーム保護。DB権限は各RPCで検証する。 */
(() => {
  "use strict";
  const mount = (callback) => {
    if (window.CARD_VISIBILITY_ADMIN_HOST)
      callback(window.CARD_VISIBILITY_ADMIN_HOST);
    else
      document.addEventListener(
        "admin-host-ready",
        () => callback(window.CARD_VISIBILITY_ADMIN_HOST),
        { once: true },
      );
  };
  const checkpoint = (host) => {
    const generation = host.generation(),
      user = host.user();
    return () =>
      host.authorized() &&
      host.generation() === generation &&
      host.user() === user;
  };
  const localDate = (value) => {
    if (!value) return "";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? ""
      : new Date(date.getTime() + 32400000).toISOString().slice(0, 16);
  };
  const utcDate = (value) => {
    if (!value) return null;
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value))
      throw Error("日時を確認してください。");
    const date = new Date(value + ":00+09:00");
    if (Number.isNaN(date.getTime()) || localDate(date) !== value)
      throw Error("日時を確認してください。");
    return date.toISOString();
  };
  const lock = (root) => {
    const controls = [...root.querySelectorAll("button,input,select,textarea")];
    const previous = controls.map((control) => control.disabled);
    controls.forEach((control) => {
      control.disabled = true;
    });
    return () =>
      controls.forEach((control, index) => {
        control.disabled = previous[index];
      });
  };
  const guards = [];
  function protect(page, dirty, saving, discard = () => {}) {
    guards.push({ page, dirty, saving, discard });
  }
  document.addEventListener("admin-page-before-change", (event) => {
    const leaving = guards.filter(
      (guard) =>
        event.detail.page !== guard.page &&
        !document.getElementById("admin-" + guard.page).hidden,
    );
    if (leaving.some((guard) => guard.saving())) {
      event.preventDefault();
      return;
    }
    const changed = leaving.filter((guard) => guard.dirty());
    if (changed.length) {
      if (!confirm("未保存の変更があります。変更を破棄して移動しますか？"))
        event.preventDefault();
      else changed.forEach((guard) => guard.discard());
    }
  });
  window.addEventListener("beforeunload", (event) => {
    if (guards.some((guard) => guard.dirty() || guard.saving())) {
      event.preventDefault();
      event.returnValue = "";
    }
  });
  window.ADMIN_WORKFLOW = Object.freeze({
    mount,
    checkpoint,
    localDate,
    utcDate,
    lock,
    protect,
  });
})();
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== card-image-transform.js ===== */
try {
(() => {
  "use strict";

  const defaults = { x: 0, y: 0, zoom: 1, angle: 0 };
  const limits = { x: [-1000, 1000], y: [-1000, 1000], zoom: [0.25, 20], angle: [-180, 180] };
  const keys = Object.keys(defaults);
  function normalize(value) {
    if (!value || typeof value !== "object") return null;
    if (!keys.every((key) => {
      const [min, max] = limits[key];
      return Number.isFinite(value[key]) && value[key] >= min && value[key] <= max;
    })) return null;
    return Object.fromEntries(keys.map((key) => [key, value[key]]));
  }

  const css = ({ x, y, zoom, angle }) =>
    `translate(${x}%, ${y}%) scale(${zoom}) rotate(${angle}deg)`;
  function wrap(markup, transform) {
    const value = normalize(transform);
    return value
      ? `<span class="card-crop-frame" style="--card-crop:${css(value)}">${markup}</span>`
      : markup;
  }
  function apply(image, transform) {
    if (!image) return;
    const value = normalize(transform);
    let frame = image.parentElement;
    if (frame?.classList.contains("card-crop-frame")) {
      if (!value) {
        frame.replaceWith(image);
        return;
      }
    } else {
      if (!value) return;
      frame = document.createElement("span");
      frame.className = "card-crop-frame";
      image.before(frame);
      frame.append(image);
    }
    frame.style.setProperty("--card-crop", css(value));
  }

  const sheet = document.createElement("style");
  sheet.textContent = `
    .card-crop-frame {
      box-sizing: border-box;
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: 460 / 670;
      overflow: hidden;
      border-radius: 8px;
      background: #eeeaf2;
      line-height: 0;
    }
    .card-crop-frame:has(> img[hidden]) { display: none; }
    .card-crop-frame > img:not([hidden]) {
      position: absolute !important;
      inset: 0 !important;
      display: block !important;
      width: 100% !important;
      height: 100% !important;
      max-width: none !important;
      max-height: none !important;
      padding: 0 !important;
      border-radius: 0 !important;
      object-fit: contain !important;
      transform-origin: center !important;
      transform: var(--card-crop) !important;
    }
    .viewer .card-crop-frame { width: min(100%, 35vh); margin-inline: auto; }
    #edit-front-preview { min-width: 0; }
    #edit-front-preview .card-crop-frame { width: min(100%, 190px); margin-inline: auto; }
    .card-crop-editor { min-inline-size: 0; margin-top: 1rem; padding: 0.8rem; }
    .card-crop-controls { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.6rem; }
    .card-crop-controls[hidden] { display: none; }
    .card-crop-controls label { display: grid; gap: 0.25rem; }
    .card-crop-controls input { width: 100%; box-sizing: border-box; min-width: 0; }
  `;
  document.head.append(sheet);
  window.CARD_IMAGE_TRANSFORM = Object.freeze({ defaults: Object.freeze(defaults), normalize, wrap, apply });
})();
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== operations-connection.js ===== */
try {
/* One operations identity and an explicitly selected registrant database. */
(() => {
  "use strict";
  const config = window.APP_CONFIG;
  const opsURL = "https://dwhlljqfredkiijrimwe.supabase.co";
  const storageKey = "card-album-admin-database:dwhlljqfredkiijrimwe";
  if (config?.supabaseUrl !== opsURL || config.operationsAdmin !== true) {
    throw Error("運営用DBのconfig.jsを配置してください。");
  }
  let selected = "main";
  try {
    const saved = sessionStorage.getItem(storageKey);
    if (/^(main|[A-Z])$/.test(saved || "")) selected = saved;
  } catch {}
  const personalNames = new Set([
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
  ]);
  let raw = null;
  let wrapped = null;
  let entries = [];
  let registryFlight = null;
  let epoch = 0;
  const requests = new Set();
  const listedUsers = new Map();
  const error = (message, code = "55000") => ({
    data: null,
    error: { message, code },
  });
  const pendingMessage = "この情報は対応する管理APIから変更してください。";

  function notifyBusy() {
    document.dispatchEvent(
      new CustomEvent("ops-admin-busy", {
        detail: { busy: requests.size > 0 },
      }),
    );
  }

  async function edge(body) {
    if (!raw) throw Error("管理者の接続を初期化できません。");
    const atEpoch = epoch;
    const controller = new AbortController();
    requests.add(controller);
    notifyBusy();
    const timer = setTimeout(() => controller.abort(), 35000);
    try {
      const session = await raw.auth.getSession();
      if (session.error || !session.data?.session?.access_token)
        throw Error("運営用DBの管理者としてログインしてください。");
      if (atEpoch !== epoch || controller.signal.aborted)
        throw Error("ログイン状態が変更されました。");
      const response = await fetch(opsURL + "/functions/v1/admin-databases", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: config.supabaseKey,
          Authorization: "Bearer " + session.data.session.access_token,
        },
        body: JSON.stringify(body),
        signal: controller.signal,
        cache: "no-store",
      });
      const result = await response.json().catch(() => null);
      if (atEpoch !== epoch) throw Error("ログイン状態が変更されました。");
      if (!response.ok || result?.success !== true) {
        const failure = Error(
          result?.message || "選択した登録者DBとの管理接続を確認できません。",
        );
        failure.code = result?.error_code || "GATEWAY_FAILED";
        throw failure;
      }
      if (result.complete === false)
        window.CARD_DIAGNOSTICS?.report(null, {
          operation: "bulk_partial",
          stage: "response",
          status: 200,
          target: "operations",
        });
      if (result.version !== "v150")
        throw Error("運営用DBのadmin-databasesをv150に更新してください。");
      if (body.action === "rpc" && result.database !== body.database)
        throw Error("応答したDBが選択先と一致しません。");
      return result;
    } finally {
      clearTimeout(timer);
      requests.delete(controller);
      notifyBusy();
    }
  }

  async function registry() {
    if (entries.length) return entries;
    if (registryFlight) return registryFlight;
    const atEpoch = epoch;
    const flight = (async () => {
      const result = await edge({ action: "list" });
      if (result.enabled !== true)
        throw Error("運営用DBでv150の有効化SQLを実行してください。");
      if (
        !Array.isArray(result.databases) ||
        !result.databases.length ||
        !result.databases.every(
          (row) =>
            row && typeof row.label === "string" && row.label &&
            /^(main|[A-Z])$/.test(row.key) &&
            row.prefix === (row.key === "main" ? "" : row.key),
        )
      ) {
        throw Error("登録者DBの一覧の形式を確認してください。");
      }
      if (atEpoch !== epoch) throw Error("ログイン状態が変更されました。");
      entries = result.databases;
      if (!entries.some((row) => row.key === selected)) selected = "";
      return entries;
    })();
    registryFlight = flight;
    try {
      return await flight;
    } finally {
      if (registryFlight === flight) registryFlight = null;
    }
  }

  const contactCursors = new Map();
  async function contactsRPC(name, args) {
    const values = { ...args };
    if (name === "card_admin_contact_list") {
      const offset = args.p_offset || 0;
      const key = args.p_status + ":" + offset;
      if (!offset) contactCursors.clear();
      if (offset && !contactCursors.has(key))
        throw Error("お問い合わせの先頭ページから読み直してください。");
      const cursor = offset ? contactCursors.get(key) : null;
      const result = await edge({
        action: "contacts",
        name,
        args: { p_status: args.p_status, p_cursor: cursor },
      });
      if (result.data.next_cursor)
        contactCursors.set(
          args.p_status + ":" + (offset + 50),
          result.data.next_cursor,
        );
      return result.data;
    }
    return (await edge({ action: "contacts", name, args: values })).data;
  }
  async function personalRPC(name, args = {}) {
    const atEpoch = epoch;
    try {
      if (name.startsWith("card_admin_contact_")) {
        return { data: await contactsRPC(name, args), error: null };
      }
      await registry();
      if (atEpoch !== epoch) throw Error("操作対象が変更されました。");
      if (!selected) throw Error("操作する登録者DBを選択してください。");
      const values = { ...args };
      if (selected !== "main" && typeof values.p_query === "string") {
        const query = values.p_query.normalize("NFKC").trim().toUpperCase();
        if (new RegExp("^" + selected + "[A-HJ-NP-Z0-9]{12}$").test(query))
          values.p_query = query.slice(1);
      }
      const response = await edge({
        action: "rpc",
        database: selected,
        name,
        args: values,
        request_id: crypto.randomUUID(),
      });
      const data = response.data;
      if (name.startsWith("card_admin_users_") && Array.isArray(data?.users)) {
        for (const user of data.users) {
          user.database_prefix = selected === "main" ? "" : selected;
          if (user.album_id && user.database_prefix)
            user.album_id = user.database_prefix + user.album_id;
          listedUsers.set(user.id, user.album_id);
        }
      }
      if (name === "card_admin_contact_list" && selected !== "main") {
        for (const message of data?.messages || []) {
          if (/^[A-HJ-NP-Z0-9]{12}$/.test(message.album_id || ""))
            message.album_id = selected + message.album_id;
        }
      }
      return { data, error: null };
    } catch (failure) {
      return error(
        failure.name === "AbortError"
          ? "処理が中断されました。書き込みの結果が不明な場合は、一覧を更新して確認してください。"
          : failure.message || "管理操作を完了できませんでした。",
        failure.code || "GATEWAY_FAILED",
      );
    }
  }

  function blockedMutation() {
    const result = Promise.resolve(error(pendingMessage));
    let chain;
    chain = new Proxy(
      {},
      {
        get(target, key) {
          if (key === "then" || key === "catch" || key === "finally")
            return result[key].bind(result);
          return () => chain;
        },
      },
    );
    return chain;
  }

  const catalogWrites = new Set([
    "card_admin_publish_pending",
    "card_admin_verse_save",
    "card_admin_verse_create_v1",
    "card_admin_catalog_delete_v2",
    "card_admin_catalog_delete_v1",
  ]);
  async function afterCatalogWrite() {
    const ticket = epoch;
    const hold = new AbortController();
    requests.add(hold);
    notifyBusy();
    const show = (state, message) => {
      if (ticket === epoch && !hold.signal.aborted) {
        document.dispatchEvent(
          new CustomEvent("ops-catalog-sync-status", {
            detail: { state, message },
          }),
        );
      }
    };
    show("pending", "保存した情報を登録者DBへ反映しています…");
    try {
      const started = Date.now();
      do {
        if (ticket !== epoch || hold.signal.aborted) return;
        const state = await edge({ action: "sync_state" });
        if (state.synced === true) {
          show("complete", "必要な情報の同期を確認しました。");
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, 700));
      } while (Date.now() - started < 12000);
      show(
        "warning",
        "保存は完了しています。登録者DBへの反映は確認中です。「最小同期の状態」で確認してください。",
      );
    } catch {
      show(
        "warning",
        "保存は完了していますが、同期の確認ができませんでした。「最小同期の状態」で確認してください。",
      );
    } finally {
      requests.delete(hold);
      notifyBusy();
    }
  }

  function catalogMutation(query) {
    let flight = null;
    const run = () =>
      (flight ||= Promise.resolve(query).then(async (result) => {
        if (!result.error) await afterCatalogWrite();
        return result;
      }));
    return new Proxy(query, {
      get(target, property) {
        if (property === "then")
          return (resolve, reject) => run().then(resolve, reject);
        if (property === "catch") return (callback) => run().catch(callback);
        if (property === "finally")
          return (callback) => run().finally(callback);
        const value = target[property];
        if (typeof value !== "function") return value;
        return (...args) => {
          const next = value.apply(target, args);
          return next && typeof next.then === "function"
            ? catalogMutation(next)
            : next;
        };
      },
    });
  }

  function wrap(client) {
    if (raw) throw Error("管理者の接続は一度だけ初期化してください。");
    raw = client;
    wrapped = new Proxy(client, {
      get(target, property) {
        if (property === "rpc")
          return (name, args = {}, options) => {
            if (name === "card_album_registration_status_v3")
              return personalRPC("card_ops_registration_status_v150", {});
            if (personalNames.has(name)) return personalRPC(name, args);
            const response = target.rpc(name, args, options);
            return catalogWrites.has(name)
              ? Promise.resolve(response).then(async (result) => {
                  if (!result.error) await afterCatalogWrite();
                  return result;
                })
              : response;
          };
        if (property === "from")
          return (table) =>
            new Proxy(target.from(table), {
              get(query, method) {
                if (["insert", "upsert", "update", "delete"].includes(method)) {
                  if (table === "card_catalog_overrides")
                    return (...args) => catalogMutation(query[method](...args));
                  if (table === "card_announcements")
                    return query[method].bind(query);
                  return blockedMutation;
                }
                const value = query[method];
                return typeof value === "function" ? value.bind(query) : value;
              },
            });
        const value = target[property];
        return typeof value === "function" ? value.bind(target) : value;
      },
    });
    window.CARD_ADMIN_SHARDS = Object.freeze({
      usersDatabase: () => selected,
      usersRPC: (name, args) => wrapped.rpc(name, args),
      async deleteUser(body) {
        if (
          body.database !== selected ||
          !listedUsers.has(body.user_id) ||
          listedUsers.get(body.user_id) !== body.album_id ||
          body.confirmation !== "DELETE_ACCOUNT"
        ) {
          throw Error(
            "削除対象のDB・アルバムIDを確認し、一覧を更新してください。",
          );
        }
        const result = await personalRPC("card_admin_delete_account", {
          p_target: body.user_id,
          p_confirmation: "DELETE_ACCOUNT",
        });
        if (result.error) throw result.error;
        if (result.data !== true)
          throw Error("対象アカウントは削除済みです。一覧を更新してください。");
        listedUsers.delete(body.user_id);
        return { deleted: true };
      },
    });
    return wrapped;
  }

  function changeDatabase(key) {
    if (!entries.some((row) => row.key === key) || key === selected)
      return false;
    if (requests.size || document.querySelector("dialog[open]")) {
      throw Error(
        "処理やダイアログを閉じてから、登録者DBを切り替えてください。",
      );
    }
    if (
      !document.dispatchEvent(
        new CustomEvent("admin-page-before-change", {
          cancelable: true,
          detail: { page: "__database_switch__" },
        }),
      )
    )
      return false;
    selected = key;
    try { sessionStorage.setItem(storageKey, key); } catch {}
    document.dispatchEvent(new Event("admin-database-changed"));
    return true;
  }

  document.addEventListener("admin-session-reset", (event) => {
    ++epoch;
    for (const request of requests) request.abort();
    requests.clear();
    if (!event.detail?.databaseChanged) entries = [];
    registryFlight = null;
    listedUsers.clear();
    contactCursors.clear();
    notifyBusy();
  });
  window.CARD_OPS_ADMIN = Object.freeze({
    wrap,
    registry,
    database: () => selected,
    changeDatabase,
    busy: () => requests.size > 0,
    settings: (database, name, args = {}, revisions, targets) =>
      edge({
        action: "settings",
        database,
        name,
        args,
        ...(revisions === undefined ? {} : { revisions }),
        ...(targets === undefined ? {} : { targets }),
      }),
    statistics: async () => (await edge({ action: "statistics" })).data,
    cardStatisticsCatalog: async () => (await edge({action:"card_statistics_catalog"})).data,
    cardStatisticsReport: async (args) => (await edge({action:"card_statistics_report",args})).data,
  });
})();
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== admin.js ===== */
try {
(async () => {
  let startupTimer;
  try {
    const $ = (id) => document.getElementById(id);
    const esc = (value) =>
      String(value ?? "").replace(
        /[&<>"']/g,
        (c) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[c],
      );
    const config = window.APP_CONFIG;
    if (
      !config ||
      !/^https:\/\/[^/]+\.supabase\.co\/?$/.test(config.supabaseUrl || "") ||
      !config.supabaseKey
    ) {
      throw Error("config.js のSupabase URL・公開キーを確認してください。");
    }
    if (!window.supabase?.createClient) {
      throw Error(
        "vendor/supabase.js を読み込めません。vendorフォルダも公開先に配置してください。",
      );
    }
    let lastConnectionFailure = "";
    const describeAdminError = (error) => {
      const detail = error?.message || String(error || "不明なエラー");
      if (/abort|timeout/i.test(detail))
        return "通信がタイムアウトしました。接続を確認して再試行してください。";
      if (/failed to fetch|network|load failed/i.test(detail))
        return (
          "Supabaseに接続できません。「接続診断」を実行してください。" +
          (lastConnectionFailure ? " 通信先：" + lastConnectionFailure : "")
        );
      if (/PGRST202|42883/.test(error?.code || "")) {
        return (
          "管理機能の設定SQLが適用されているか確認してください。詳細：" + detail
        );
      }
      if (/email not confirmed/i.test(detail))
        return "運営用DBのAuthで管理者メールアドレスが確認済みか確認してください。";
      return detail;
    };
    const errorText = (error) => {
      const captchaMessage = window.CARD_CAPTCHA?.errorMessage(error);
      if (captchaMessage) return captchaMessage;
      const detail = describeAdminError(error);
      const receipt = window.CARD_DIAGNOSTICS?.feedback(error);
      return receipt && !detail.includes(receipt)
        ? detail + " エラーコード：" + receipt
        : detail;
    };
    let persistSession = true;
    try {
      const key = "card-album-admin-storage-check";
      localStorage.setItem(key, "1");
      localStorage.removeItem(key);
    } catch {
      persistSession = false;
    }
    let forceAdminLogin = () => {};
    const adminPrivateRequests = new Set();
    async function boundedFetch(input, init = {}) {
      const requestURL = new URL(
        typeof input === "string" || input instanceof URL ? input : input.url,
        location.href,
      );
      const path = requestURL.pathname;
      const name = decodeURIComponent(path.split("/").pop());
      const privateRequest =
        requestURL.origin === new URL(config.supabaseUrl).origin &&
        path.startsWith("/rest/v1/") &&
        ((/^card_admin_/.test(name) && name !== "card_admin_mfa_identity") ||
          /^card_visibility_admin_/.test(name) ||
          /^card_qr_admin_/.test(name) ||
          name === "card_account_presence_touch");
      if (privateRequest && !session)
        return Response.json(
          { code: "PGRST301", message: "ログインし直してください。" },
          { status: 401 },
        );
      const requestGeneration = privateRequest ? generation : null,
        requestUser = privateRequest ? session?.user?.id : null;
      const stillCurrent = () =>
        !privateRequest ||
        (generation === requestGeneration && session?.user?.id === requestUser);
      const controller = new AbortController();
      if (privateRequest) adminPrivateRequests.add(controller);
      const abort = () => controller.abort();
      if (init.signal?.aborted) abort();
      else init.signal?.addEventListener("abort", abort, { once: true });
      const timer = setTimeout(abort, 20000);
      try {
        const response = await fetch(input, {
          ...init,
          signal: controller.signal,
        });
        if (response.status === 401 || response.status === 403)
          queueMicrotask(() => {
            if (stillCurrent()) forceAdminLogin();
          });
        else if (!response.ok) {
          try {
            const detail = await response.clone().json();
            if (
              detail.code === "42501" ||
              /管理者権限が必要|ログインが必要|認証が必要/.test(
                detail.message || "",
              )
            )
              queueMicrotask(() => {
                if (stillCurrent()) forceAdminLogin();
              });
          } catch {}
        }
        return response;
      } catch (error) {
        try {
          lastConnectionFailure = new URL(
            typeof input === "string" || input instanceof URL
              ? input
              : input.url,
          ).pathname;
        } catch {
          lastConnectionFailure = "不明";
        }
        throw error;
      } finally {
        clearTimeout(timer);
        adminPrivateRequests.delete(controller);
        init.signal?.removeEventListener("abort", abort);
      }
    }
    if (config.publicSiteUrl) $("public-site-link").href = config.publicSiteUrl;
    else $("public-site-link").hidden = true;
    const db = window.CARD_OPS_ADMIN.wrap(
      window.supabase.createClient(config.supabaseUrl, config.supabaseKey, {
        auth: {
          storageKey:
            "card-album-admin-auth:" +
            new URL(config.supabaseUrl).hostname.split(".")[0],
          detectSessionInUrl: false,
          persistSession,
        },
        global: { fetch: boundedFetch },
      }),
    );
    let session = null,
      authorized = false,
      generation = 0,
      cardPage = 1,
      userPage = 1,
      editing = null;
    let contactPage = 1;
    let usageSnapshot = null,
      usageFetchedAt = 0,
      usageBusy = false,
      detailsBusy = false,
      detailsFetchedAt = 0;
    let syncProgressTimer = null,
      syncProgressBusy = false,
      syncRequestedUntil = 0;
    let notificationTimer = null,
      notificationBusy = false,
      userRows = new Map(),
      deletingUser = null;
    let usersRequest = 0,
      contactsRequest = 0,
      cardsRequest = 0;
    let catalogFetchedAt = 0;
    let catalogCache = null,
      catalogFlight = null,
      catalogRevision = 0;
    let accessFlight = null,
      accessUser = null;
    let notificationFetchedAt = 0;
    let baseCards = [],
      overrides = new Map();
    const pageSize = 24;
    const arrayFields = new Set([
      "series",
      "type",
      "category",
      "brand",
      "songs",
    ]);
    const labels = {
      name: "カード名",
      code: "カードコード",
      rarity: "レアリティ",
      character: "キャラクター",
      series: "弾数",
      type: "タイプ",
      category: "カテゴリ",
      brand: "ブランド",
      songs: "遊べる曲",
      family: "アイプリの種類",
      variant: "カードの種類",
      front: "表面画像URL",
      back: "裏面画像URL",
    };
    const timestamp = (value) =>
      value
        ? new Date(value).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })
        : "—";
    const message = (text) => {
      $("admin-message").textContent = text;
    };
    function hidePrivateData({ databaseChanged = false, checkingAccess = false } = {}) {
      document.dispatchEvent(new CustomEvent("admin-session-reset", {
        detail: { databaseChanged },
      }));
      invalidateUsage();
      for (const controller of adminPrivateRequests) controller.abort();
      adminPrivateRequests.clear();
      clearMfaPanel();
      authorized = false;
      document.dispatchEvent(new Event("admin-auth-changed"));
      $("invitation-url").value = "";
      $("invitation-result").hidden = true;
      $("invitation-list").replaceChildren();
      $("invitation-message").textContent = "";
      usersRefreshBusy = false;
      clearTimeout(userSearchTimer);
      usersRequest++;
      contactsRequest++;
      cardsRequest++;
      catalogCache = null;
      catalogFetchedAt = 0;
      catalogFlight = null;
      catalogRevision++;
      notificationFetchedAt = 0;
      clearInterval(notificationTimer);
      clearInterval(syncProgressTimer);
      trafficLoadedAt = 0;
      trafficPending = null;
      clearTimeout(trafficTimer);
      $("traffic-auto").checked = false;
      $("reload-traffic").disabled = false;
      $("traffic-message").textContent = "";
      $("traffic-history-chart").replaceChildren();
      $("traffic-history-rows").replaceChildren();
      syncRequestedUntil = 0;
      $("sync-progress-status").textContent = "";
      $("sync-progress-counts").replaceChildren();
      $("sync-progress-time").textContent = "";
      userRows.clear();
      usersTotal = 0;
      usersCheckedAt = null;
      $("users-checked-at").textContent = "";
      $("user-page").textContent = "";
      $("user-result-count").textContent = "";
      $("user-prev").disabled = $("user-next").disabled = true;
      document.querySelectorAll("[data-user-state] b").forEach(count => {
        count.textContent = "—";
      });
      $("usage-measured").textContent = "";
      usageSnapshot = null;
      usageFetchedAt = detailsFetchedAt = 0;
      for (const id of [
        "usage-detail-cards",
        "usage-detail-stats",
        "usage-detail-tables",
        "usage-detail-cron",
        "usage-detail-http",
      ])
        $(id).replaceChildren();
      $("usage-detail-period").textContent = "";
      $("usage-details-message").textContent =
        "必要なときだけ詳細を取得します。";

      deletingUser = null;
      $("contact-alert").hidden = true;
      baseCards = [];
      pendingEpoch++;
      pendingRows = [];
      pendingLoaded = false;
      pendingFlight = null;
      editingPending = publishingPending = null;
      $("pending-fields").replaceChildren();
      $("pending-note").value = "";
      $("pending-evidence-url").value = "";
      $("pending-evidence-note").value = "";
      $("pending-reason").textContent = "";
      $("pending-target").textContent = "";
      $("pending-message").textContent = "";
      $("pending-confirm-name").textContent = "";
      $("pending-confirm-message").textContent = "";
      announcementRequest++;
      announcementRows.clear();
      announcementEditing = announcementDeleting = null;
      announcementPage = 0;
      $("announcement-list").replaceChildren();
      $("announcement-form").reset();
      $("announcement-delete-name").textContent = "";
      $("announcement-save-message").textContent = "";
      overrides.clear();
      editing = null;
      verseRequest++;
      verseHistoryRequest++;
      verseRows.clear();
      contactRows.clear();
      contactReplyRows.clear();
      contactReplyEditing = null;
      $("contact-reply-body").value = "";
      $("contact-reply-status").textContent = "";
      if ($("contact-reply-dialog").open) $("contact-reply-dialog").close();
      verseEditing = contactDeleting = null;
      $("verse-admin-list").replaceChildren();
      $("verse-history-list").replaceChildren();
      $("verse-editor-fields").replaceChildren();
      for (const id of ["verse-editor-dialog", "contact-delete-dialog"])
        if ($(id).open) $(id).close();
      cardPage = userPage = contactPage = 1;
      $("admin-account").textContent = "";
      message("");
      $("admin-app").hidden = true;
      $("admin-nav").hidden = true;
      $("admin-auth").hidden = databaseChanged || checkingAccess;
      for (const id of [
        "user-list",
        "log-list",
        "admin-card-list",
        "contact-list",
        "usage-cards",
        "usage-tables",
        "traffic-totals",
        "traffic-chart",
      ])
        $(id).replaceChildren();
      for (const id of [
        "edit-dialog",
        "pending-dialog",
        "announcement-dialog",
        "announcement-delete-dialog",
        "pending-confirm-dialog",
        "confirm-dialog",
        "delete-user-dialog",
      ])
        if ($(id).open) $(id).close();
    }
    let mfaOwner = null;
    let mfaFactor = null;
    let mfaPendingFactor = null;
    let mfaBusy = false;
    function sessionAal(next) {
      try {
        const payload = next.access_token
          .split(".")[1]
          .replace(/-/g, "+")
          .replace(/_/g, "/");
        return JSON.parse(atob(payload)).aal;
      } catch {
        return null;
      }
    }
    function clearMfaPanel() {
      document.getElementById("admin-mfa-panel")?.remove();
      if ($("admin-login")) $("admin-login").hidden = false;
      mfaOwner = mfaFactor = mfaPendingFactor = null;
      mfaBusy = false;
    }
    async function ensureAdminMfa() {
      const user = session?.user?.id;
      if (!user) return false;
      const level = await db.auth.mfa.getAuthenticatorAssuranceLevel();
      if (level.error) throw level.error;
      if (session?.user?.id !== user) return false;
      if (level.data?.currentLevel === "aal2") {
        clearMfaPanel();
        return true;
      }
      const factors = await db.auth.mfa.listFactors();
      if (factors.error) throw factors.error;
      if (session?.user?.id !== user) return false;
      const verified = (factors.data?.totp || []).filter(
        (f) => f.status === "verified",
      );
      clearMfaPanel();
      mfaOwner = user;
      mfaFactor = verified[0]?.id || null;
      $("admin-login").hidden = true;
      const panel = document.createElement("section");
      panel.id = "admin-mfa-panel";
      panel.className = "admin-mfa-panel";
      panel.innerHTML =
        '<span class="eyebrow">SECURITY</span><h2>管理者の２段階認証</h2><p data-mfa-help></p><div data-mfa-enrollment hidden><img data-mfa-qr alt="認証アプリ登録用のQRコード"><label>手動登録用キー<input data-mfa-secret type="text" readonly autocomplete="off" spellcheck="false"></label><small>QRコードやキーは他の人に送らないでください。認証アプリのバックアップ方法も確認してください。</small></div><label data-mfa-factor-wrap hidden>認証アプリ<select data-mfa-factor></select></label><button type="button" class="primary" data-mfa-enroll>認証アプリを登録する</button><form data-mfa-form hidden><label>認証アプリの６桁コード<input data-mfa-code type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required></label><button type="submit" class="primary" data-mfa-verify>コードを確認して進む</button></form><p data-mfa-message role="status"></p><button type="button" data-mfa-cancel>ログアウトして戻る</button>';
      $("admin-auth-message").before(panel);
      $("admin-auth").hidden = false;
      const find = (q) => panel.querySelector(q);
      const alive = () =>
        session?.user?.id === user && mfaOwner === user && panel.isConnected;
      find("[data-mfa-help]").textContent = verified.length
        ? "登録済みの認証アプリを開き、表示されるコードを入力してください。"
        : "認証アプリでQRコードを読み取り、表示される６桁コードを入力します。登録前に管理データは表示しません。";
      find("[data-mfa-enroll]").hidden = verified.length > 0;
      find("[data-mfa-form]").hidden = verified.length === 0;
      for (const factor of verified) {
        const option = document.createElement("option");
        option.value = factor.id;
        option.textContent = factor.friendly_name || "認証アプリ";
        find("[data-mfa-factor]").append(option);
      }
      find("[data-mfa-factor-wrap]").hidden = verified.length < 2;
      find("[data-mfa-factor]").onchange = (e) => {
        mfaFactor = e.target.value;
      };
      function setBusy(value) {
        mfaBusy = value;
        panel
          .querySelectorAll("button,input,select")
          .forEach((node) => (node.disabled = value));
      }
      find("[data-mfa-enroll]").onclick = async () => {
        if (!alive() || mfaBusy) return;
        setBusy(true);
        find("[data-mfa-message]").textContent = "登録の準備中…";
        try {
          // 同じ画面が以前に発行した未確認の因子のみ整理。確認済みの因子は削除しません。
          for (const factor of factors.data?.all || []) {
            if (
              factor.status === "unverified" &&
              factor.factor_type === "totp" &&
              factor.friendly_name === "カードアルバム運営"
            ) {
              const removed = await db.auth.mfa.unenroll({
                factorId: factor.id,
              });
              if (removed.error) throw removed.error;
              if (!alive()) return;
            }
          }
          const enrolled = await db.auth.mfa.enroll({
            factorType: "totp",
            friendlyName: "カードアルバム運営",
            issuer: "カードアルバム",
          });
          if (enrolled.error) throw enrolled.error;
          if (!alive()) return;
          mfaFactor = mfaPendingFactor = enrolled.data.id;
          const qr = enrolled.data.totp?.qr_code;
          if (typeof qr !== "string" || !enrolled.data.totp?.secret)
            throw Error("登録用の情報を取得できませんでした。");
          find("[data-mfa-qr]").src = qr.startsWith("data:image/svg+xml")
            ? qr
            : "data:image/svg+xml;charset=utf-8," + encodeURIComponent(qr);
          find("[data-mfa-secret]").value = enrolled.data.totp.secret;
          find("[data-mfa-enrollment]").hidden = false;
          find("[data-mfa-enroll]").hidden = true;
          find("[data-mfa-form]").hidden = false;
          find("[data-mfa-message]").textContent =
            "認証アプリに登録したら、コードを入力してください。";
        } catch {
          if (alive())
            find("[data-mfa-message]").textContent =
              "準備できませんでした。接続とSupabaseのTOTP設定を確認し、ログインし直してください。";
        } finally {
          if (alive()) setBusy(false);
        }
      };
      find("[data-mfa-form]").onsubmit = async (event) => {
        event.preventDefault();
        if (!alive() || mfaBusy) return;
        const code = find("[data-mfa-code]").value.normalize("NFKC").trim();
        if (!/^\d{6}$/.test(code) || !mfaFactor) {
          find("[data-mfa-message]").textContent =
            "６桁のコードを入力してください。";
          return;
        }
        setBusy(true);
        find("[data-mfa-message]").textContent = "コードを確認中…";
        try {
          const challenge = await db.auth.mfa.challenge({
            factorId: mfaFactor,
          });
          if (challenge.error) throw challenge.error;
          if (!alive()) return;
          const verification = await db.auth.mfa.verify({
            factorId: mfaFactor,
            challengeId: challenge.data.id,
            code,
          });
          find("[data-mfa-code]").value = "";
          if (verification.error) throw verification.error;
          if (!alive()) return;
          const current = await db.auth.getSession();
          if (current.error) throw current.error;
          if (current.data?.session?.user?.id !== user) return;
          mfaPendingFactor = null;
          clearMfaPanel();
          await checkAccess(current.data.session);
        } catch {
          if (alive()) {
            find("[data-mfa-code]").value = "";
            find("[data-mfa-message]").textContent =
              "確認できませんでした。認証アプリの新しいコードを入力してください。";
          }
        } finally {
          if (alive()) setBusy(false);
        }
      };
      find("[data-mfa-cancel]").onclick = async () => {
        if (!alive() || mfaBusy) return;
        setBusy(true);
        try {
          if (mfaPendingFactor)
            await db.auth.mfa.unenroll({ factorId: mfaPendingFactor });
          await db.auth.signOut({ scope: "local" });
        } finally {
          if (session?.user?.id === user || !session) {
            generation++;
            session = null;
            hidePrivateData();
            clearMfaPanel();
          }
        }
      };
      $("admin-auth-message").textContent = "";
      return false;
    }
    const mfaStyle = document.createElement("style");
    mfaStyle.textContent =
      ".admin-mfa-panel{margin:22px 0;padding:20px;border:1px solid var(--line,#e8dfe9);border-radius:20px;background:var(--soft,#faf6fb)}.admin-mfa-panel h2{margin:6px 0 10px;font-size:19px}.admin-mfa-panel p,.admin-mfa-panel small{font-size:12px;line-height:1.8}.admin-mfa-panel label{display:grid;gap:7px;margin:14px 0;font-size:12px}.admin-mfa-panel input,.admin-mfa-panel select{box-sizing:border-box;width:100%;min-width:0;font-size:16px;padding:12px;border-radius:11px;border:1px solid #ddd5df;background:white;color:inherit}.admin-mfa-panel [data-mfa-code]{text-align:center;letter-spacing:.3em}.admin-mfa-panel [data-mfa-qr]{display:block;width:min(220px,100%);height:auto;margin:16px auto}.admin-mfa-panel [data-mfa-secret]{font-size:16px;font-family:monospace;letter-spacing:.03em}.admin-mfa-panel button{width:100%;margin-top:10px}.admin-mfa-panel [data-mfa-cancel]{background:transparent;box-shadow:none;font-size:12px}.admin-mfa-panel [hidden]{display:none!important}";
    document.head.append(mfaStyle);

    function checkAccess(next) {
      const uid = next?.user?.id;
      if (
        authorized &&
        uid &&
        uid === session?.user?.id &&
        sessionAal(next) === "aal2"
      ) {
        session = next;
        return Promise.resolve();
      }
      if (accessFlight && accessUser === uid) return accessFlight;
      accessUser = uid;
      const flight = checkAccessUnsafe(next);
      accessFlight = flight;
      flight
        .finally(() => {
          if (accessFlight === flight) {
            accessFlight = null;
            accessUser = null;
          }
        })
        .catch(() => {});
      return flight;
    }
    async function checkAccessUnsafe(next) {
      const current = ++generation;
      session = next;
      hidePrivateData({ checkingAccess: !!session });
      if (!session) {
        requireAdminAction();
        return;
      }
      $("admin-auth-message").textContent = "管理者権限を確認中…";
      let result;
      try {
        result = await db.rpc("card_admin_mfa_identity");
      } catch (error) {
        if (current === generation) {
          $("admin-auth").hidden = false;
          $("admin-auth-message").textContent = errorText(error);
        }
        return;
      }
      const { data, error } = result;
      if (current !== generation) return;
      if (error || data !== true) {
        $("admin-auth").hidden = false;
        $("admin-auth-message").textContent = error
          ? "権限を確認できません。" + errorText(error)
          : "このアカウントには管理者権限がありません。管理者権限の移行・設定を確認してください。";
        return;
      }
      try {
        if (!(await ensureAdminMfa()) || current !== generation) return;
        const finalCheck = await db.rpc("is_card_admin");
        if (current !== generation) return;
        if (finalCheck.error || finalCheck.data !== true)
          throw Error("管理者権限を確認できませんでした。");
      } catch (error) {
        if (current === generation) {
          $("admin-auth").hidden = false;
          $("admin-auth-message").textContent = errorText(error);
        }
        return;
      }
      $("admin-auth-message").textContent = "";
      adminPresenceLoggingOut = false;
      adminPresenceSent = 0;
      openAdmin(restoredAdminPage(session.user.id));
      recordAdminPresence();
      notificationTimer = null;
    }
    function openAdmin(page) {
      authorized = true;
      $("admin-auth").hidden = true;
      $("admin-app").hidden = false;
      $("admin-nav").hidden = false;
      $("admin-account").textContent =
        (session.user.user_metadata?.nickname || "管理者") + "の管理画面";
      cardPage = 1;
      showPage(page);
      document.dispatchEvent(new Event("admin-auth-changed"));
      refreshContactNotification();
    }
    async function readAll(table, columns) {
      const rows = [];
      let offset = 0;
      while (true) {
        const { data, error } = await db
          .from(table)
          .select(columns)
          .order(table === "card_catalog" ? "id" : "card_id")
          .range(offset, offset + 499);
        if (error) throw error;
        if (!Array.isArray(data)) throw Error(table + " の応答が不正です。");
        rows.push(...data);
        if (data.length < 500) break;
        offset += 500;
      }
      return rows;
    }
    async function getCatalog(force = false) {
      if (force) window.PUBLIC_CATALOG_CACHE.invalidate();
      const result = await window.PUBLIC_CATALOG_CACHE.load(db);
      catalogCache = result;
      catalogFetchedAt = Date.now();
      return { result, revision: catalogRevision };
    }
    function invalidateCatalog() {
      window.PUBLIC_CATALOG_CACHE.invalidate();
      catalogRevision++;
      catalogCache = null;
      catalogFetchedAt = 0;
      catalogFlight = null;
      cardsRequest++;
    }
    async function loadCards(force = false) {
      if (!authorized) return;
      const current = generation,
        request = ++cardsRequest;
      message("カード情報を読み込み中…");
      try {
        const { result, revision } = await getCatalog(force);
        if (
          current !== generation ||
          request !== cardsRequest ||
          revision !== catalogRevision ||
          !authorized
        )
          return;
        baseCards = result.cards.filter(
          (card) => card && typeof card.id === "string",
        );
        overrides = new Map(result.overrides.map((r) => [r.card_id, r.patch]));
        renderCards();
        await refreshSyncProgress();
        message(
          baseCards.length
            ? ""
            : "カードが未登録です。移行またはカード追加SQLを実行してください。",
        );
      } catch (e) {
        if (current === generation && request === cardsRequest && authorized)
          message("読み込めませんでした。" + errorText(e));
      }
    }
    function combined(card) {
      return { ...card, ...(overrides.get(card.id) || {}) };
    }
    function missingCardText(value) {
      const text =
        typeof value === "string" ? value.normalize("NFKC").trim() : "";
      return (
        !text ||
        /^(?:記載なし|未(?:取得|登録|設定|確認)|(?:カード名|キャラクター|曲名|カードコード|コード|AP)(?:未(?:取得|登録|設定|確認)|なし))$/.test(
          text,
        )
      );
    }
    function missingCardFields(card, includeBack = false) {
      const fields = [];
      if (missingCardText(card.name)) fields.push(["name", "カード名"]);
      if (missingCardText(card.code)) fields.push(["code", "カードコード"]);
      if (missingCardText(card.character))
        fields.push(["character", "キャラクター"]);
      if (missingCardText(card.rarity)) fields.push(["rarity", "レアリティ"]);
      if (missingCardText(card.front)) fields.push(["front", "表面画像"]);
      if (
        card.game === "aipri" &&
        (!Array.isArray(card.songs) ||
          !card.songs.some((song) => !missingCardText(song)))
      )
        fields.push(["songs", "曲名"]);
      if (
        card.game === "aikatsu" &&
        !(
          typeof card.ap === "number" &&
          Number.isInteger(card.ap) &&
          card.ap >= 0
        )
      )
        fields.push(["ap", "AP"]);
      if (includeBack && missingCardText(card.back))
        fields.push(["back", "裏面画像"]);
      return fields;
    }
    function matchesMissingCardFilter(card, mode) {
      if (!mode || mode === "all") return true;
      const missing = missingCardFields(card, mode === "back");
      return mode === "missing"
        ? missing.length > 0
        : missing.some(([key]) => key === mode);
    }
    function missingCardBadge(card) {
      const missing = missingCardFields(
        card,
        $("admin-missing")?.value === "back",
      );
      return missing.length
        ? `<span class="missing-fields-badge">未登録：${esc(missing.map(([, label]) => label).join("・"))}</span>`
        : "";
    }

    function cardResults() {
      const query = $("admin-query")
          .value.normalize("NFKC")
          .toLowerCase()
          .trim(),
        game = $("admin-game").value,
        missingMode = $("admin-missing").value;
      const state = location.hash === "#manual" ? "pending" : "registered";
      const registered = state === "pending" ? [] : baseCards.map(combined);
      const drafts =
        state === "registered"
          ? []
          : pendingRows
              .filter((row) => isUnregisteredCandidate(row.card))
              .map((row) => ({ ...row.card, _pendingId: row.id }));
      return [...registered, ...drafts].filter(
        (c) =>
          (!game || c.game === game) &&
          matchesMissingCardFilter(c, missingMode) &&
          (!query ||
            [c.id, c.code, c.name, c.character]
              .join(" ")
              .normalize("NFKC")
              .toLowerCase()
              .includes(query)),
      );
    }
    function renderCards() {
      const cards = cardResults();
      cardPage = Math.min(
        cardPage,
        Math.max(1, Math.ceil(cards.length / pageSize)),
      );
      $("admin-count").textContent = `${cards.length}件`;
      $("admin-card-list").innerHTML = cards
        .slice((cardPage - 1) * pageSize, cardPage * pageSize)
        .map(
          (c) =>
            `<article class="admin-card">${c.front ? window.CARD_IMAGE_TRANSFORM.wrap(`<img src="${esc(c.front)}" alt="${esc(c.name || c.code)}" loading="lazy">`, c.frontTransform) : '<div class="pending-no-image">画像未登録</div>'}<div class="catalog-description"><h2>${esc(c.name || "カード名未設定")}</h2><p class="muted">${esc([c.code, c.rarity, c.character].filter(Boolean).join(" · "))}</p><p class="muted">${esc(c.game === "aikatsu" ? "アイカツ！アンコール" : c.family || "アイプリ")}</p></div>${overrides.has(c.id) ? '<span class="override-badge">修正を適用中</span>' : ""}${missingCardBadge(c)}${c._pendingId ? `<span class="pending-badge">SQL保留・根拠確認待ち</span><button data-pending-edit="${esc(c._pendingId)}">編集・正式登録</button>` : `<div class="catalog-row-actions"><button type="button" data-edit="${esc(c.id)}">編集</button><button type="button" class="danger" data-card-delete="${esc(c.id)}">強制削除</button></div>`}</article>`,
        )
        .join("");
      $("card-page").textContent =
        `${cardPage} / ${Math.max(1, Math.ceil(cards.length / pageSize))}`;
      $("card-prev").disabled = cardPage === 1;
      $("card-next").disabled = cardPage * pageSize >= cards.length;
    }
    function setEditorFrontTransform(value) {
      const transform = window.CARD_IMAGE_TRANSFORM.normalize(value);
      $("edit-front-crop").checked = !!transform;
      for (const [key, initial] of Object.entries(
        window.CARD_IMAGE_TRANSFORM.defaults,
      )) {
        $("edit-form").elements.namedItem("crop-" + key).value =
          transform?.[key] ?? initial;
      }
      updateEditorFrontPreview();
    }
    function editorFrontTransform() {
      if (!$("edit-front-crop").checked) return null;
      const fields = $("edit-form").elements;
      const values = Object.keys(window.CARD_IMAGE_TRANSFORM.defaults).map(
        (key) => [key, fields.namedItem("crop-" + key).valueAsNumber],
      );
      return window.CARD_IMAGE_TRANSFORM.normalize(Object.fromEntries(values));
    }
    function updateEditorFrontPreview() {
      const input = $("edit-fields").querySelector('[data-field="front"]');
      const enabled = $("edit-front-crop").checked;
      const controls = $("edit-front-crop-controls");
      controls.hidden = !enabled;
      for (const field of controls.querySelectorAll("input"))
        field.disabled = !enabled;
      const image = $("edit-image");
      const url = input?.value.trim() || "";
      if (url.startsWith("https://")) {
        if (image.getAttribute("src") !== url) image.src = url;
        image.hidden = false;
      } else {
        image.removeAttribute("src");
        image.hidden = true;
      }
      window.CARD_IMAGE_TRANSFORM.apply(image, editorFrontTransform());
    }
    $("edit-form").addEventListener("input", (event) => {
      if (
        event.target.matches(
          '[data-field="front"], #edit-front-crop, input[name^="crop-"]',
        )
      ) {
        updateEditorFrontPreview();
      }
    });
    $("edit-front-crop-reset").onclick = () => setEditorFrontTransform(null);

    function openEditor(id) {
      const base = baseCards.find((c) => c.id === id);
      if (!base || !authorized) return;
      editing = base;
      const card = combined(base);
      $("edit-title").textContent = card.name || card.code;
      $("edit-id").textContent = card.id;
      $("edit-message").textContent = "";
      const keys =
        base.game === "aikatsu"
          ? [
              "name",
              "code",
              "rarity",
              "character",
              "series",
              "type",
              "category",
              "brand",
              "variant",
              "front",
              "back",
            ]
          : [
              "name",
              "code",
              "rarity",
              "character",
              "family",
              "series",
              "songs",
              "type",
              "brand",
              "front",
              "back",
            ];
      $("edit-fields").innerHTML = keys
        .map((key) => {
          let value = card[key] ?? "";
          if (arrayFields.has(key))
            value = (Array.isArray(value) ? value : [value]).join("\n");
          if (key === "variant" && !value) value = "通常";
          if (key === "family" || key === "variant") {
            const choices =
              key === "family" ? ["おねがい", "ひみつ"] : ["通常", "パラレル"];
            return `<label>${labels[key]}<select data-field="${key}">${choices.map((v) => `<option ${value === v ? "selected" : ""}>${v}</option>`).join("")}</select></label>`;
          }
          return `<label>${labels[key]}${arrayFields.has(key) ? `<textarea data-field="${key}" placeholder="1行に1項目">${esc(value)}</textarea>` : `<input data-field="${key}" value="${esc(value)}" ${["name", "code"].includes(key) ? "required" : ""} maxlength="2000">`}</label>`;
        })
        .join("");
      setEditorFrontTransform(card.frontTransform);
      $("override-remove").disabled = !overrides.has(id);
      $("edit-dialog").showModal();
    }
    async function saveEditor(event) {
      event.preventDefault();
      if (!authorized || !editing) return;
      const current = generation,
        id = editing.id,
        patch = { ...(overrides.get(id) || {}) };
      $("edit-save").disabled = true;
      try {
        document.querySelectorAll("[data-field]").forEach((input) => {
          const key = input.dataset.field;
          const value = arrayFields.has(key)
            ? [
                ...new Set(
                  input.value
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                ),
              ]
            : input.value.trim();
          const original = arrayFields.has(key)
            ? editing[key] || []
            : editing[key] || (key === "variant" ? "通常" : "");
          if (JSON.stringify(value) === JSON.stringify(original))
            delete patch[key];
          else patch[key] = value;
        });
        const transform = editorFrontTransform();
        if (
          $("edit-front-crop").checked &&
          (!transform || !String(patch.front ?? editing.front ?? "").trim())
        ) {
          throw Error(
            "表面画像URLと、調整欄の範囲内の数値を入力してください。",
          );
        }
        if (transform) patch.frontTransform = transform;
        else delete patch.frontTransform;
        const result = Object.keys(patch).length
          ? await db
              .from("card_catalog_overrides")
              .upsert({ card_id: id, patch }, { onConflict: "card_id" })
          : await db.from("card_catalog_overrides").delete().eq("card_id", id);
        if (result.error) throw result.error;
        if (current !== generation || !authorized) return;
        invalidateCatalog();
        Object.keys(patch).length
          ? overrides.set(id, patch)
          : overrides.delete(id);
        $("edit-dialog").close();
        renderCards();
        message(
          "カード情報を保存しました。一般サイトには次回更新時に反映されます。",
        );
      } catch (e) {
        if (current === generation)
          $("edit-message").textContent = "保存できませんでした。" + e.message;
      } finally {
        $("edit-save").disabled = false;
      }
    }
    let adminPresenceLoggingOut = false,
      adminPresencePending = Promise.resolve(),
      adminPresenceSent = 0;
    function recordAdminPresence(logout = false) {
      // The operations administrator is not an account of a registrant DB.
      return Promise.resolve();
    }
    async function recordAdminConfirmedLogout() {
      // Local auth sign-out is sufficient; no registrant presence is attributed to this administrator.
    }
    let userState = "all",
      userShare = "all",
      userQuery = "",
      userSort = "newest",
      usersTotal = 0,
      usersRefreshBusy = false,
      userSearchTimer,
      usersCheckedAt = null;
    const stateLabels = {
      online: "ログイン中",
      offline: "ログアウト中",
      unknown: "状態不明",
    };
    function accountStatusDot(status) {
      const state = status in stateLabels ? status : "unknown";
      return (
        '<span class="account-status-dot is-' +
        state +
        '" aria-hidden="true"></span>'
      );
    }
    let userQRMin = null,
      userQRMax = null,
      userQRTimer;
    function qrFilterChanged() {
      clearTimeout(userQRTimer);
      const mode = $("user-qr-filter").value;
      $("user-qr-range").hidden = mode !== "range";
      const min = $("user-qr-min"),
        max = $("user-qr-max");
      min.setCustomValidity("");
      max.setCustomValidity("");
      const low =
        mode === "yes"
          ? 1
          : mode === "no"
            ? 0
            : mode === "range" && min.value !== ""
              ? Number(min.value)
              : null;
      const high =
        mode === "no"
          ? 0
          : mode === "range" && max.value !== ""
            ? Number(max.value)
            : null;
      if (mode === "range" && (!min.checkValidity() || !max.checkValidity()))
        return;
      if (low !== null && high !== null && low > high) {
        max.setCustomValidity("最大件数は最小件数以上にしてください。");
        max.reportValidity();
        return;
      }
      userQRTimer = setTimeout(() => {
        userQRMin = low;
        userQRMax = high;
        userPage = 1;
        loadUsers();
      }, 250);
    }
    $("user-qr-filter").onchange = qrFilterChanged;
    $("user-qr-min").oninput = qrFilterChanged;
    $("user-qr-max").oninput = qrFilterChanged;
    function userArgs(include = true) {
      return {
        p_offset: (userPage - 1) * 100,
        p_limit: 100,
        p_status: userState,
        p_share: userShare,
        p_query: userQuery,
        p_sort: userSort,
        p_include_ownership: include,
        p_qr_min: userQRMin,
        p_qr_max: userQRMax,
      };
    }
    function userKey() {
      return [
        window.CARD_ADMIN_SHARDS?.usersDatabase() || "main",
        generation,
        userPage,
        userState,
        userQuery,
        userSort,
        userShare,
        userQRMin,
        userQRMax,
      ].join("|");
    }
    function dateCell(value) {
      if (!value || !Number.isFinite(Date.parse(value))) return "—";
      const date = new Date(value);
      return (
        "<span>" +
        esc(date.toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" })) +
        "</span><small>" +
        esc(
          date.toLocaleTimeString("ja-JP", {
            timeZone: "Asia/Tokyo",
            hour: "2-digit",
            minute: "2-digit",
          }),
        ) +
        "</small>"
      );
    }
    function userShareCell(u) {
      if (!u.has_share_link)
        return '<span class="user-share-state is-none">未発行</span>';
      const scopes = Array.isArray(u.share_scopes) ? u.share_scopes : [];
      const labels = {
        aikatsu: "アイカツ",
        onegai: "おねがい",
        himitsu: "ひみつ",
        "verse-onegai": "おねがいバース",
        "verse-himitsu": "ひみつバース",
      };
      const status = scopes.length
        ? "公開 " + scopes.length + "種類"
        : "全て非公開";
      const badge =
        '<span class="user-share-state ' +
        (scopes.length ? "is-public" : "is-private") +
        '" title="' +
        esc(scopes.map((s) => labels[s] || s).join("・")) +
        '">発行済み · ' +
        status +
        "</span>";
      if (!/^[0-9a-f]{64}$/.test(u.share_token || ""))
        return badge + '<small class="user-share-note">URL再表示不可</small>';
      const url = new URL(
        u.database_prefix ? "./?view=shared" : "share/",
        "https://iprimaker.github.io/card-management/",
      );
      if (u.database_prefix) url.searchParams.set("db", u.database_prefix);
      url.hash = u.share_token;
      return (
        badge +
        '<a class="user-share-link" href="' +
        esc(url.href) +
        '" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" title="' +
        esc(url.href) +
        '">共有 ↗</a>'
      );
    }
    function paintUsers() {
      const opened = new Set(
        [...$("user-list").querySelectorAll("details[open]")].map(
          (d) => d.dataset.userDetail,
        ),
      );
      $("user-list").innerHTML =
        [...userRows.values()]
          .map((u) => {
            const state =
                u.presence_status in stateLabels
                  ? u.presence_status
                  : "unknown",
              n = (k) => Number(u[k]) || 0,
              cardTotal = [
                "aikatsu_count",
                "onegai_count",
                "himitsu_count",
                "other_count",
              ].reduce((a, k) => a + n(k), 0),
              verseTotal =
                n("verse_onegai_coordinates") + n("verse_himitsu_coordinates");
            return `<tr><td class="account-status-cell"><span class="account-state is-${state}" title="${esc("直近の画面通信：" + timestamp(u.presence_seen_at) + " ／ 明示的ログアウト：" + timestamp(u.presence_logout_at))}">${accountStatusDot(state)}${stateLabels[state]}</span></td><td class="user-identity"><strong>${esc(u.nickname || "未設定")}</strong><span class="album-id-cell">${esc(u.album_id || "未発行")}</span></td><td class="user-date">${dateCell(u.created_at)}</td><td class="user-date">${dateCell(u.last_sign_in_at)}</td><td class="inactive-days">${u.inactive_days != null && Number.isFinite(Number(u.inactive_days)) ? Math.max(0, Number(u.inactive_days)) + "日" : "—"}</td><td class="ownership-detail ownership-compact"><div class="user-owned-summary"><strong>カード ${cardTotal.toLocaleString()}枚</strong><span>バース ${verseTotal.toLocaleString()}コーデ · プリマジ ${n("primagi_coordinates")}コーデ</span></div><details data-user-detail="${esc(u.id)}" ${opened.has(u.id) ? "open" : ""}><summary>所持数の内訳</summary><div class="user-owned-breakdown"><span>アイカツ <b>${n("aikatsu_count")}枚</b></span><span>おねがい <b>${n("onegai_count")}枚</b></span><span>ひみつ <b>${n("himitsu_count")}枚</b></span>${n("other_count") ? "<span>その他 <b>" + n("other_count") + "枚</b></span>" : ""}<span>おねがいバース <b>${n("verse_onegai_coordinates")}コーデ ／ ${n("verse_onegai_parts")}枚（パーツ）</b></span><span>ひみつバース <b>${n("verse_himitsu_coordinates")}コーデ ／ ${n("verse_himitsu_parts")}枚（パーツ）</b></span><span>プリマジ <b>${n("primagi_coordinates")}コーデ ／ ${n("primagi_parts")}枚（パーツ）</b></span></div></details></td><td class="user-share-cell">${userShareCell(u)}</td><td><button class="danger compact-button" data-delete-user="${esc(u.id)}" ${(window.CARD_ADMIN_SHARDS?.usersDatabase() || "main") === "main" && u.id === session?.user.id ? "disabled" : ""}>強制削除</button></td></tr>`;
          })
          .join("") ||
        '<tr><td colspan="8" class="user-empty">条件に一致する登録者はいません。</td></tr>';
      $("user-page").textContent = usersTotal
        ? (userPage - 1) * 100 +
          1 +
          "〜" +
          Math.min(userPage * 100, usersTotal) +
          " / " +
          usersTotal +
          "人"
        : "0人";
      $("user-prev").disabled = userPage <= 1;
      $("user-next").disabled = userPage * 100 >= usersTotal;
      $("user-result-count").textContent =
        "該当 " + usersTotal.toLocaleString() + "人";
    }
    function applyUserMeta(data) {
      usersTotal = Number(data.total) || 0;
      for (const button of document.querySelectorAll("[data-user-state]")) {
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.userState === userState),
        );
        button.querySelector("b").textContent = Number(
          data.counts?.[button.dataset.userState] || 0,
        ).toLocaleString();
      }
      usersCheckedAt = data.checked_at;
      $("users-checked-at").textContent =
        ($("users-auto-refresh").checked
          ? "状態確認："
          : "自動更新停止中・前回確認：") + timestamp(usersCheckedAt);
    }
    function markUsersStale() {
      userRows.forEach((u) => (u.presence_status = "unknown"));
      paintUsers();
      document
        .querySelectorAll("[data-user-state] b")
        .forEach((e) => (e.textContent = "—"));
      $("users-checked-at").textContent =
        "状態を再確認できません。更新してください。";
    }
    async function adminUserRPC(name, args) {
      const provider = window.CARD_ADMIN_SHARDS;
      if (provider && provider.usersDatabase() !== "main")
        return provider.usersRPC(name, args);
      return db.rpc(name, args);
    }
    async function loadUsersUnsafe() {
      if (!authorized) return;
      const key = userKey(),
        request = ++usersRequest;
      message("登録者を読み込み中…");
      const { data, error } = await adminUserRPC(
        "card_admin_users_fast_v1",
        userArgs(),
      );
      if (!authorized || key !== userKey() || request !== usersRequest) return;
      if (error || !Array.isArray(data?.users)) {
        markUsersStale();
        message(error ? errorText(error) : "登録者の形式を確認してください。");
        return;
      }
      if (data.total === 0) userPage = 1;
      if (userPage > 1 && data.users.length === 0 && data.total > 0) {
        userPage = Math.max(1, Math.ceil(data.total / 100));
        return loadUsersUnsafe();
      }
      const primagiResult = await adminUserRPC(
        "card_admin_primagi_user_counts",
        { p_users: data.users.map((u) => u.id) },
      );
      if (!authorized || key !== userKey() || request !== usersRequest) return;
      if (primagiResult.error) {
        markUsersStale();
        message(
          "プリマジの所持数を取得できません。追加SQLと管理者認証を確認してください。",
        );
        return;
      }
      userRows = new Map(
        data.users.map((u) => [
          u.id,
          { ...u, ...(primagiResult.data?.[u.id] || {}) },
        ]),
      );
      applyUserMeta(data);
      paintUsers();
      message("");
    }
    async function refreshAccountStatus() {
      if (
        usersRefreshBusy ||
        !authorized ||
        document.hidden ||
        $("admin-users").hidden ||
        !$("users-auto-refresh").checked
      )
        return;
      usersRefreshBusy = true;
      const key = userKey(),
        request = usersRequest;
      try {
        const { data, error } = await adminUserRPC(
          "card_admin_users_fast_v1",
          userArgs(false),
        );
        if (!authorized || key !== userKey() || request !== usersRequest)
          return;
        if (error || !Array.isArray(data?.users)) throw Error();
        if (
          data.users.map((u) => u.id).join("|") !==
          [...userRows.keys()].join("|")
        ) {
          await loadUsersUnsafe();
          return;
        }
        data.users.forEach((u) =>
          userRows.set(u.id, { ...userRows.get(u.id), ...u }),
        );
        applyUserMeta(data);
        paintUsers();
      } catch {
        if (authorized && key === userKey() && request === usersRequest)
          markUsersStale();
      } finally {
        usersRefreshBusy = false;
      }
    }
    window.CARD_PAGE_LIFECYCLE.repeat(() => refreshAccountStatus(), 30000);
    document.querySelectorAll("[data-user-state]").forEach(
      (button) =>
        (button.onclick = () => {
          userState = button.dataset.userState;
          userPage = 1;
          loadUsers();
        }),
    );
    $("user-search").oninput = () => {
      clearTimeout(userSearchTimer);
      userQuery = $("user-search").value.normalize("NFKC").trim();
      userPage = 1;
      usersRequest++;
      userSearchTimer = setTimeout(() => loadUsers(), 300);
    };
    $("users-auto-refresh").onchange = () => {
      if ($("users-auto-refresh").checked) refreshAccountStatus();
      else
        $("users-checked-at").textContent =
          "自動更新停止中・前回確認：" + timestamp(usersCheckedAt);
    };
    $("user-sort").onchange = () => {
      userSort = $("user-sort").value;
      userPage = 1;
      loadUsers();
    };
    $("user-share-filter").onchange = () => {
      userShare = $("user-share-filter").value;
      userPage = 1;
      loadUsers();
    };
    $("user-filter-reset").onclick = () => {
      clearTimeout(userSearchTimer);
      clearTimeout(userQRTimer);
      userQRMin = userQRMax = null;
      $("user-qr-filter").value = "all";
      $("user-qr-range").hidden = true;
      $("user-qr-min").value = $("user-qr-max").value = "";
      $("user-qr-min").setCustomValidity("");
      $("user-qr-max").setCustomValidity("");
      userState = "all";
      userShare = "all";
      $("user-share-filter").value = "all";
      userQuery = "";
      userSort = "newest";
      userPage = 1;
      $("user-search").value = "";
      $("user-sort").value = "newest";
      loadUsers();
    };
    async function loadLogsUnsafe() {
      if (!authorized) return;
      const current = generation;
      const { data, error } = await db
        .from("card_admin_log")
        .select("card_id,action,created_at,before_patch,after_patch")
        .order("id", { ascending: false })
        .limit(100);
      if (current !== generation || !authorized) return;
      if (error) {
        message(errorText(error));
        return;
      }
      $("log-list").innerHTML = (data || [])
        .map((row) => {
          const fields = [
            ...new Set([
              ...Object.keys(row.before_patch || {}),
              ...Object.keys(row.after_patch || {}),
            ]),
          ].filter(
            (k) =>
              JSON.stringify(row.before_patch?.[k]) !==
              JSON.stringify(row.after_patch?.[k]),
          );
          return `<details class="compact-history"><summary><span class="history-action">${{ DELETE: "解除", INSERT: "追加", UPDATE: "更新" }[row.action] || esc(row.action)}</span><strong>${esc(row.card_id)}</strong><small>${esc(timestamp(row.created_at))}</small></summary><p class="muted">変更項目：${esc(fields.map((k) => labels[k] || k).join("、"))}</p></details>`;
        })
        .join("");
      message("最新100件を表示しています。");
    }
    async function guardedLoad(loader) {
      const current = generation,
        page = userPage,
        request = usersRequest + 1;
      try {
        await loader();
      } catch (error) {
        if (
          current === generation &&
          authorized &&
          (loader !== loadUsersUnsafe ||
            (request === usersRequest && page === userPage))
        )
          message(errorText(error));
      }
    }
    function loadUsers() {
      return guardedLoad(loadUsersUnsafe);
    }
    function loadLogs() {
      return guardedLoad(loadLogsUnsafe);
    }
    let importPage = 1,
      importCardPage = 1,
      selectedImportBatch = null;
    let importOnlyNew = true,
      importHistoryRequest = 0,
      importCardsRequest = 0;
    let importBatches = [];
    const importPageSize = 20;

    async function loadImports() {
      if (!authorized) return;
      const current = generation,
        request = ++importHistoryRequest;
      $("import-message").textContent = "追加履歴を確認中…";
      try {
        const { data, error } = await db.rpc("card_admin_import_history", {
          p_offset: (importPage - 1) * importPageSize,
          p_limit: importPageSize,
        });
        if (error) throw error;
        if (
          !authorized ||
          current !== generation ||
          request !== importHistoryRequest
        )
          return;
        importBatches = data?.batches || [];
        const total = Number(data?.total) || 0;
        $("import-batches").innerHTML = importBatches
          .map(
            (batch) => `
          <button type="button" class="import-batch" data-import-batch="${esc(batch.id)}" aria-pressed="false">
            <strong>${esc(batch.record_kind === "baseline" ? "記録開始時点" : timestamp(batch.recorded_at))}</strong>
            <span>${batch.record_kind === "baseline" ? `既存カード ${Number(batch.baseline_count) || 0}枚` : `新規 ${Number(batch.added_count) || 0}枚 · 更新 ${Number(batch.updated_count) || 0}枚${Number(batch.deleted_count) ? ` · 削除 ${Number(batch.deleted_count)}枚` : ""}`}</span>
          </button>`,
          )
          .join("");
        $("import-page").textContent =
          `${importPage} / ${Math.max(1, Math.ceil(total / importPageSize))}`;
        $("import-prev").disabled = importPage <= 1;
        $("import-next").disabled = importPage * importPageSize >= total;
        $("import-message").textContent = total
          ? ""
          : "追加履歴はまだありません。";
        if (
          !importBatches.some(
            (batch) => String(batch.id) === selectedImportBatch,
          )
        ) {
          selectedImportBatch = importBatches.length
            ? String(importBatches[0].id)
            : null;
          importCardPage = 1;
        }
        if (selectedImportBatch) await loadImportCards();
        else $("import-card-list").innerHTML = "";
      } catch (error) {
        if (
          authorized &&
          current === generation &&
          request === importHistoryRequest
        )
          $("import-message").textContent = /PGRST202|42883/.test(
            error?.code || "",
          )
            ? "同梱の01-import-history.sqlを先に実行してください。"
            : "履歴を取得できませんでした。" + errorText(error);
      }
    }

    async function loadImportCards() {
      if (!authorized || !selectedImportBatch) return;
      const current = generation,
        request = ++importCardsRequest;
      const batchID = selectedImportBatch,
        onlyNew = importOnlyNew;
      $("import-card-message").textContent = "カードを確認中…";
      $("import-card-list").innerHTML = "";
      document
        .querySelectorAll("[data-import-batch]")
        .forEach((button) =>
          button.setAttribute(
            "aria-pressed",
            String(button.dataset.importBatch === batchID),
          ),
        );
      document
        .querySelectorAll("[data-import-mode]")
        .forEach((button) =>
          button.setAttribute(
            "aria-pressed",
            String((button.dataset.importMode === "new") === onlyNew),
          ),
        );
      try {
        const { data, error } = await db.rpc("card_admin_import_cards", {
          p_batch_id: batchID,
          p_offset: (importCardPage - 1) * pageSize,
          p_limit: pageSize,
          p_only_new: onlyNew,
        });
        if (error) throw error;
        if (
          !authorized ||
          current !== generation ||
          request !== importCardsRequest ||
          batchID !== selectedImportBatch
        )
          return;
        const batch = data?.batch,
          rows = data?.cards || [],
          total = Number(data?.total) || 0;
        $("import-selected-title").textContent =
          batch?.record_kind === "baseline"
            ? "記録開始前のカード"
            : batch
              ? timestamp(batch.recorded_at)
              : "追加履歴";
        $("import-card-count").textContent =
          `${onlyNew ? "新規追加" : "変更カード"} ${total}枚`;
        $("import-card-message").textContent =
          batch?.record_kind === "baseline"
            ? "この時点の既存カード数のみを記録しています。過去の追加日・実行履歴は復元していません。"
            : rows.length
              ? ""
              : onlyNew
                ? "この回の新規追加カードはありません。全変更で更新カードを確認できます。"
                : "この回のカード情報はありません。";
        $("import-card-list").innerHTML = rows
          .map(
            (card) => `
          <article class="admin-card import-card">
            ${card.front ? `<img src="${esc(card.front)}" alt="${esc(card.name || card.code)}" loading="lazy">` : ""}
            <span class="import-operation operation-${esc(card.operation.toLowerCase())}">${{ INSERT: "新規追加", UPDATE: "更新", DELETE: "削除" }[card.operation] || "変更"}</span>
            <p class="muted">${esc(card.code || card.card_id)} · ${esc(card.rarity || "記載なし")}</p>
            <p>${esc(card.name || "カード名未設定")}</p>
            ${card.operation === "UPDATE" ? `<small class="muted">変更：${esc((card.changed_fields || []).map((key) => labels[key] || { ap: "AP", coordinateDefinitions: "コーデ構成" }[key] || key).join("・"))}</small>` : ""}
            ${card.operation !== "DELETE" ? `<button type="button" data-import-edit="${esc(card.card_id)}">現在の情報を確認・編集</button>` : ""}
          </article>`,
          )
          .join("");
        $("import-card-page").textContent =
          `${importCardPage} / ${Math.max(1, Math.ceil(total / pageSize))}`;
        $("import-card-prev").disabled = importCardPage <= 1;
        $("import-card-next").disabled = importCardPage * pageSize >= total;
      } catch (error) {
        if (
          authorized &&
          current === generation &&
          request === importCardsRequest
        )
          $("import-card-message").textContent =
            "カードを取得できませんでした。" + errorText(error);
      }
    }

    $("reload-imports").onclick = () => loadImports();
    $("import-batches").onclick = (event) => {
      const button = event.target.closest("[data-import-batch]");
      if (!button || button.dataset.importBatch === selectedImportBatch) return;
      selectedImportBatch = button.dataset.importBatch;
      importCardPage = 1;
      loadImportCards();
    };
    document.querySelectorAll("[data-import-mode]").forEach(
      (button) =>
        (button.onclick = () => {
          const onlyNew = button.dataset.importMode === "new";
          if (onlyNew === importOnlyNew) return;
          importOnlyNew = onlyNew;
          importCardPage = 1;
          loadImportCards();
        }),
    );
    $("import-prev").onclick = () => {
      if (importPage > 1) {
        importPage--;
        loadImports();
      }
    };
    $("import-next").onclick = () => {
      importPage++;
      loadImports();
    };
    $("import-card-prev").onclick = () => {
      if (importCardPage > 1) {
        importCardPage--;
        loadImportCards();
      }
    };
    $("import-card-next").onclick = () => {
      importCardPage++;
      loadImportCards();
    };
    $("import-card-list").onclick = async (event) => {
      const button = event.target.closest("[data-import-edit]");
      if (!button || !authorized) return;
      const id = button.dataset.importEdit,
        current = generation;
      try {
        if (!baseCards.some((card) => card.id === id)) {
          const { result } = await getCatalog(true);
          if (!authorized || current !== generation) return;
          baseCards = result.cards.filter(
            (card) => card && typeof card.id === "string",
          );
          overrides = new Map(
            result.overrides.map((row) => [row.card_id, row.patch]),
          );
        }
        if (!baseCards.some((card) => card.id === id)) {
          $("import-card-message").textContent =
            "現在のカードDBには存在しません。削除済みの可能性があります。";
          return;
        }
        openEditor(id);
      } catch (error) {
        if (authorized && current === generation)
          $("import-card-message").textContent =
            "カードを確認できませんでした。" + errorText(error);
      }
    };

    function isUnregisteredCandidate(card) {
      if (card._review?.kind === "metadata") return false;
      const code = String(card.code || "")
        .trim()
        .toUpperCase();
      const generic =
        !code ||
        [
          "SP",
          "SPECIAL",
          "PROMO",
          "記載なし",
          "未取得",
          "未確認",
          "未登録",
        ].includes(code);
      return !baseCards.some((base) => {
        const current = combined(base);
        if (current.game !== card.game) return false;
        return (
          current.id === card.id ||
          current.id === card._review?.target_id ||
          current.id === card._review?.formal_id ||
          (card.front &&
            (current.front === card.front || base.front === card.front)) ||
          (!generic &&
            String(current.code || "")
              .trim()
              .toUpperCase() === code)
        );
      });
    }
    let pendingRows = [],
      pendingLoaded = false,
      pendingFlight = null,
      pendingEpoch = 0;
    let editingPending = null,
      pendingBusy = false,
      publishingPending = null;
    const draftFields = [
      "name",
      "code",
      "rarity",
      "character",
      "series",
      "songs",
      "type",
      "category",
      "brand",
      "front",
      "back",
      "source",
      "distribution",
      "variant",
      "ap",
    ];
    const draftLabels = {
      ...labels,
      source: "確認元URL",
      distribution: "配布・入手方法",
      ap: "AP",
    };
    async function loadPending(force = false) {
      if (!authorized || (!force && pendingLoaded)) return;
      if (pendingFlight) return pendingFlight;
      const current = generation,
        epoch = pendingEpoch;
      const flight = (async () => {
        const rows = [];
        for (let offset = 0; ; offset += 500) {
          const { data, error } = await db.rpc("card_admin_pending_cards", {
            p_offset: offset,
            p_limit: 500,
          });
          if (error) throw error;
          if (!authorized || current !== generation || epoch !== pendingEpoch)
            return;
          const batch = data?.cards;
          if (!Array.isArray(batch))
            throw new Error("保留カードの取得結果を確認してください。");
          rows.push(...batch);
          if (batch.length < 500) break;
        }
        if (!authorized || current !== generation || epoch !== pendingEpoch)
          return;
        pendingRows = rows;
        pendingLoaded = true;
        renderCards();
      })();
      pendingFlight = flight;
      try {
        await flight;
      } catch (error) {
        if (authorized && current === generation)
          message(
            "保留カードを取得できませんでした。01-pending-cards.sqlの実行を確認してください。 " +
              errorText(error),
          );
      } finally {
        if (pendingFlight === flight) pendingFlight = null;
      }
    }
    function openPending(id = null) {
      if (!authorized || pendingBusy) return;
      const row = id ? pendingRows.find((r) => r.id === id) : null;
      if (id && (!row || !isUnregisteredCandidate(row.card))) {
        message(
          "このカードは登録済みか整理済みです。登録済み一覧から確認してください。",
        );
        return;
      }
      editingPending = row || {
        id: null,
        card: { game: "aipri", family: "おねがい" },
        note: "",
      };
      const card = editingPending.card;
      const review = card._review || { kind: "new_card" };
      $("pending-reason").textContent =
        review.reason ||
        editingPending.note ||
        "SQL作成時に根拠不足で追加を見送ったカード候補";
      $("pending-target").textContent =
        review.kind === "metadata"
          ? "登録済みカードの項目補完（保留対象外）"
          : "カード本体が未登録・人間による確認が必要";
      $("pending-evidence-url").value = review.evidence_url || "";
      $("pending-evidence-note").value = review.evidence_note || "";
      $("pending-incomplete").checked = false;
      $("pending-title").textContent = id
        ? "SQL保留候補を確認"
        : "SQL保留候補を追加";
      $("pending-game").value = card.game || "aipri";
      $("pending-family").value = card.family || "おねがい";
      $("pending-fields").innerHTML = draftFields
        .map((key) => {
          const value = Array.isArray(card[key])
            ? card[key].join("\n")
            : (card[key] ?? "");
          return `<label>${esc(draftLabels[key] || key)}${arrayFields.has(key) ? '<textarea rows="2"' : `<input ${key === "ap" ? 'type="number" min="0" max="9999999" step="1"' : 'type="text"'}`} data-pending-field="${key}" maxlength="2000" ${arrayFields.has(key) ? "" : `value="${esc(value)}"`}>${arrayFields.has(key) ? esc(value) + "</textarea>" : ""}${arrayFields.has(key) ? "<small>複数ある場合は改行で分けて入力</small>" : ""}</label>`;
        })
        .join("");
      if (review.kind === "metadata") {
        $("pending-game").disabled = $("pending-family").disabled = true;
        for (const input of $("pending-fields").querySelectorAll(
          "[data-pending-field]",
        ))
          input.disabled = !review.fields.includes(input.dataset.pendingField);
      } else $("pending-game").disabled = $("pending-family").disabled = false;
      $("pending-note").value = editingPending.note || "";
      $("pending-incomplete").checked = false;
      $("pending-message").textContent = "";
      $("pending-dialog").showModal();
    }
    async function savePending() {
      if (!authorized || !editingPending || pendingBusy) return null;
      const current = generation;
      const card = { ...editingPending.card, game: $("pending-game").value };
      card._review = {
        ...(card._review || { kind: "new_card" }),
        evidence_url: $("pending-evidence-url").value.trim(),
        evidence_note: $("pending-evidence-note").value.trim(),
        evidence_confirmed: $("pending-incomplete").checked,
      };
      if (card.game === "aipri") card.family = $("pending-family").value;
      else delete card.family;
      for (const input of $("pending-fields").querySelectorAll(
        "[data-pending-field]",
      )) {
        const key = input.dataset.pendingField,
          value = input.value.trim();
        if (
          card._review.kind === "metadata" &&
          !card._review.fields?.includes(key)
        )
          continue;
        if (arrayFields.has(key))
          card[key] = [
            ...new Set(
              value
                .split("\n")
                .map((v) => v.trim())
                .filter(Boolean),
            ),
          ];
        else if (key === "ap") {
          if (
            value &&
            (!Number.isInteger(Number(value)) ||
              Number(value) < 0 ||
              Number(value) > 9999999)
          ) {
            $("pending-message").textContent =
              "APは0〜9999999の整数で入力してください。";
            return null;
          }
          card.ap = value === "" ? null : Number(value);
        } else card[key] = value;
      }
      pendingBusy = true;
      $("pending-save").disabled = $("pending-publish").disabled = true;
      $("pending-message").textContent = "保存しています…";
      try {
        const { data, error } = await db.rpc("card_admin_save_pending", {
          p_id: editingPending.id,
          p_card: card,
          p_note: $("pending-note").value.trim(),
        });
        if (error) throw error;
        if (!authorized || current !== generation) return null;
        const row = {
          id: data.id,
          card: data.card,
          note: $("pending-note").value.trim(),
        };
        pendingEpoch++;
        pendingLoaded = false;
        pendingRows = [...pendingRows.filter((r) => r.id !== row.id), row];
        editingPending = row;
        renderCards();
        $("pending-message").textContent =
          "保留保存しました。一般側には表示されません。";
        return row.id;
      } catch (error) {
        if (authorized && current === generation)
          $("pending-message").textContent = errorText(error);
        return null;
      } finally {
        pendingBusy = false;
        $("pending-save").disabled = $("pending-publish").disabled = false;
      }
    }
    $("pending-new").onclick = () => openPending();
    $("pending-refresh").onclick = () => loadPending(true);
    $("pending-form").onsubmit = async (event) => {
      event.preventDefault();
      await savePending();
    };
    $("pending-close").onclick = () => {
      if (!pendingBusy) $("pending-dialog").close();
    };
    $("pending-dialog").addEventListener("cancel", (event) => {
      if (pendingBusy) event.preventDefault();
    });
    $("pending-publish").onclick = async () => {
      const id = await savePending();
      if (!id || !authorized) return;
      publishingPending = { id, allow: false };
      $("pending-confirm-name").textContent =
        editingPending.card.name ||
        editingPending.card.code ||
        "名称未設定のカード";
      $("pending-confirm-title").textContent =
        "確認した未登録カードを正式登録しますか？";
      $("pending-confirm-message").textContent = "";
      $("pending-confirm-dialog").showModal();
    };
    $("pending-confirm-cancel").onclick = () => {
      if (!pendingBusy) $("pending-confirm-dialog").close();
    };
    $("pending-confirm-dialog").addEventListener("cancel", (event) => {
      if (pendingBusy) event.preventDefault();
    });
    $("pending-confirm-register").onclick = async () => {
      if (!publishingPending || !authorized || pendingBusy) return;
      const current = generation,
        target = publishingPending;
      pendingBusy = true;
      $("pending-confirm-register").disabled = true;
      try {
        const { data, error } = await db.rpc("card_admin_publish_pending", {
          p_id: target.id,
          p_allow_incomplete: target.allow,
        });
        if (error) throw error;
        if (!authorized || current !== generation) return;
        pendingEpoch++;
        pendingRows = pendingRows.filter((r) => r.id !== target.id);
        pendingLoaded = false;
        $("pending-confirm-dialog").close();
        $("pending-dialog").close();
        invalidateCatalog();
        renderCards();
        await loadCards(true);
        message("根拠を確認した内容を登録しました：" + data);
      } catch (error) {
        if (authorized && current === generation)
          $("pending-confirm-message").textContent = errorText(error);
      } finally {
        pendingBusy = false;
        $("pending-confirm-register").disabled = false;
      }
    };

    let announcementKind = "notice";
    let announcementRows = new Map(),
      announcementPage = 0,
      announcementRequest = 0;
    let announcementEditing = null,
      announcementDeleting = null,
      announcementBusy = false;
    async function loadAnnouncements() {
      if (!authorized) return;
      const current = generation,
        request = ++announcementRequest;
      $("announcement-message").textContent = "読み込んでいます…";
      try {
        const { data, error } = await db
          .from("card_announcements")
          .select("*")
          .eq("kind", announcementKind)
          .order("posted_at", { ascending: false })
          .order("id", { ascending: false })
          .range(announcementPage * 20, announcementPage * 20 + 20);
        if (error) throw error;
        if (
          !authorized ||
          current !== generation ||
          request !== announcementRequest
        )
          return;
        announcementRows = new Map(
          (data || []).slice(0, 20).map((row) => [row.id, row]),
        );
        $("announcement-list").innerHTML = [...announcementRows.values()]
          .map(
            (row) =>
              `<article class="announcement-admin-card"><div class="announcement-admin-meta"><span class="announcement-kind ${row.kind === "notice" ? "notice" : "update"}">${row.kind === "notice" ? "お知らせ" : "更新情報"}</span>${row.important ? '<span class="important-tag">重要</span>' : ""}<span class="announcement-state ${row.published ? "published" : "draft"}">${row.published ? "公開中" : "非公開"}</span><time>${esc(timestamp(row.posted_at))}</time></div><h2>${esc(row.title)}</h2><div class="editor-actions"><button type="button" data-announcement-edit="${esc(row.id)}">編集</button><button type="button" class="danger" data-announcement-delete="${esc(row.id)}">削除</button></div></article>`,
          )
          .join("");
        $("announcement-message").textContent = announcementRows.size
          ? ""
          : "まだ登録されていません。";
        $("announcement-prev").disabled = announcementPage === 0;
        $("announcement-next").disabled = (data || []).length <= 20;
      } catch (error) {
        if (
          authorized &&
          current === generation &&
          request === announcementRequest
        )
          $("announcement-message").textContent = errorText(error);
      }
    }
    function editAnnouncement(id = null) {
      if (!authorized || announcementBusy) return;
      const row = id ? announcementRows.get(id) : null;
      if (id && !row) return;
      announcementEditing = row || null;
      $("announcement-editor-title").textContent = row
        ? "掲載情報を編集"
        : "掲載情報を追加";
      $("announcement-kind").value = row?.kind || announcementKind;
      $("announcement-title").value = row?.title || "";
      $("announcement-body").value = row?.body || "";
      $("announcement-posted-at").value = jstInput(
        row?.posted_at || new Date(),
      );
      $("announcement-published").checked = row?.published ?? true;
      $("announcement-important").checked = row?.important ?? false;
      $("announcement-save-message").textContent = "";
      $("announcement-dialog").showModal();
    }
    document.querySelectorAll("[data-announcement-kind]").forEach(
      (button) =>
        (button.onclick = () => {
          announcementKind = button.dataset.announcementKind;
          announcementPage = 0;
          document
            .querySelectorAll("[data-announcement-kind]")
            .forEach((b) =>
              b.setAttribute("aria-pressed", String(b === button)),
            );
          loadAnnouncements();
        }),
    );
    $("announcement-add").onclick = () => editAnnouncement();
    $("announcement-refresh").onclick = () => loadAnnouncements();
    $("announcement-prev").onclick = () => {
      announcementPage = Math.max(0, announcementPage - 1);
      loadAnnouncements();
    };
    $("announcement-next").onclick = () => {
      announcementPage++;
      loadAnnouncements();
    };
    $("announcement-close").onclick = () => {
      if (!announcementBusy) $("announcement-dialog").close();
    };
    $("announcement-dialog").addEventListener("cancel", (event) => {
      if (announcementBusy) event.preventDefault();
    });
    $("announcement-delete-dialog").addEventListener("cancel", (event) => {
      if (announcementBusy) event.preventDefault();
    });
    $("announcement-form").onsubmit = async (event) => {
      event.preventDefault();
      if (!authorized || announcementBusy) return;
      const current = generation,
        row = announcementEditing;
      const values = {
        kind: $("announcement-kind").value,
        title: $("announcement-title").value.trim(),
        body: $("announcement-body").value.trim(),
        published: $("announcement-published").checked,
        important: $("announcement-important").checked,
        posted_at: new Date(
          $("announcement-posted-at").value + "+09:00",
        ).toISOString(),
      };
      if (!values.title || !values.body) {
        $("announcement-save-message").textContent =
          "タイトルと本文を入力してください。";
        return;
      }
      announcementBusy = true;
      $("announcement-save").disabled = true;
      try {
        const query = row
          ? db
              .from("card_announcements")
              .update(values)
              .eq("id", row.id)
              .eq("updated_at", row.updated_at)
          : db.from("card_announcements").insert(values);
        const { data, error } = await query.select("id");
        if (error) throw error;
        if (!authorized || current !== generation) return;
        if (!data?.length)
          throw new Error(
            "別の操作で更新・削除されています。一覧を更新して再度編集してください。",
          );
        $("announcement-dialog").close();
        await loadAnnouncements();
      } catch (error) {
        if (authorized && current === generation)
          $("announcement-save-message").textContent = errorText(error);
      } finally {
        announcementBusy = false;
        $("announcement-save").disabled = false;
      }
    };
    $("announcement-list").onclick = (event) => {
      const edit = event.target.closest("[data-announcement-edit]");
      if (edit) {
        editAnnouncement(edit.dataset.announcementEdit);
        return;
      }
      const button = event.target.closest("[data-announcement-delete]");
      if (!button || announcementBusy) return;
      announcementDeleting = announcementRows.get(
        button.dataset.announcementDelete,
      );
      if (!announcementDeleting) return;
      $("announcement-delete-name").textContent = announcementDeleting.title;
      $("announcement-delete-message").textContent = "";
      $("announcement-delete-dialog").showModal();
    };
    $("announcement-delete-cancel").onclick = () => {
      if (!announcementBusy) $("announcement-delete-dialog").close();
    };
    $("announcement-delete-confirm").onclick = async () => {
      if (!authorized || !announcementDeleting || announcementBusy) return;
      const current = generation,
        row = announcementDeleting;
      announcementBusy = true;
      $("announcement-delete-confirm").disabled = true;
      try {
        const { data, error } = await db
          .from("card_announcements")
          .delete()
          .eq("id", row.id)
          .eq("updated_at", row.updated_at)
          .select("id");
        if (error) throw error;
        if (!authorized || current !== generation) return;
        if (!data?.length)
          throw new Error(
            "別の操作で更新・削除されています。一覧を更新してください。",
          );
        $("announcement-delete-dialog").close();
        if (announcementRows.size === 1 && announcementPage) announcementPage--;
        await loadAnnouncements();
      } catch (error) {
        if (authorized && current === generation)
          $("announcement-delete-message").textContent = errorText(error);
      } finally {
        announcementBusy = false;
        $("announcement-delete-confirm").disabled = false;
      }
    };

    const adminReloadKey = "card-admin:reload-view:v1:" + new URL(config.supabaseUrl).hostname;
    const adminPages = new Set(["visibility", "cards", "manual", "users", "imports", "logs", "contacts", "usage", "statistics", "errors", "operations", "verse", "announcements", "system-notices"]);
    let adminCurrentPage = "users";
    window.addEventListener("pagehide", () => {
      if (!authorized || !session?.user?.id || !adminPages.has(adminCurrentPage)) return;
      try { sessionStorage.setItem(adminReloadKey, JSON.stringify({user:session.user.id, page:adminCurrentPage, at:Date.now()})); } catch {}
    });
    function restoredAdminPage(user) {
      let saved;
      try { saved=JSON.parse(sessionStorage.getItem(adminReloadKey)||"null"); sessionStorage.removeItem(adminReloadKey); } catch {}
      return performance.getEntriesByType("navigation")[0]?.type === "reload" &&
        saved?.user === user && Number.isFinite(saved.at) && Date.now()-saved.at >= 0 && Date.now()-saved.at < 1800000 && adminPages.has(saved.page)
        ? saved.page : "users";
    }
    document.addEventListener("admin-database-changed", () => {
      if (!authorized || !session?.user?.id) return;
      generation++;
      hidePrivateData({ databaseChanged: true });
      openAdmin(adminCurrentPage);
    });
    function showPage(page) {
      if (!adminPages.has(page)) return false;
      if (!requireAdminAction()) return;
      if (
        !document.dispatchEvent(
          new CustomEvent("admin-page-before-change", {
            cancelable: true,
            detail: { page },
          }),
        )
      )
        return false;
      adminCurrentPage = page;
      history.replaceState(null, "", "#" + page);
      for (const id of [
        "visibility",
        "cards",
        "users",
        "imports",
        "logs",
        "contacts",
        "usage",
        "statistics",
        "errors",
        "operations",
        "verse",
        "announcements",
        "system-notices",
      ])
        $("admin-" + id).hidden =
          id !== page && !(id === "cards" && page === "manual");
      document.querySelectorAll("[data-page]").forEach((b) => {
        b.classList.toggle("active", b.dataset.page === page);
        if (b.dataset.page === page) b.setAttribute("aria-current", "page");
        else b.removeAttribute("aria-current");
      });
      message("");
      clearInterval(syncProgressTimer);
      const manual = page === "manual";
      $("manual-entry-tools").hidden = !manual;
      $("catalog-card-actions").hidden = manual;
      $("card-management-title").textContent = manual
        ? "手動追加"
        : "カード情報";
      $("card-management-help").textContent = manual
        ? "カードの候補を保存・正式登録するか、新しいコーデを登録できます。"
        : "登録済みカードを検索し、情報の編集や削除ができます。";
      if (page === "cards" || manual) {
        cardPage = 1;
        renderCards();
        loadCards();
        if (manual) {
          loadPending();
          refreshSyncProgress();
        }
      }
      if (page === "announcements") loadAnnouncements();
      if (page === "imports") loadImports();
      if (page === "users") loadUsers();
      if (page === "logs") loadLogs();
      if (page === "contacts") loadContacts();
      if (page === "usage") loadUsage();
      if (page === "verse") loadVerseAdmin();
      document.dispatchEvent(
        new CustomEvent("admin-page-changed", { detail: { page } }),
      );
    }
    $("connection-test").onclick = async () => {
      const button = $("connection-test"),
        report = $("connection-report");
      button.disabled = true;
      report.hidden = false;
      const lines = [
        "画面のURL：" + location.origin + location.pathname,
        "Supabase URL：" + config.supabaseUrl,
        "直前の通信失敗：" + (lastConnectionFailure || "記録なし"),
      ];
      if (location.protocol === "file:")
        lines.push(
          "ファイルを直接開いています。HTTP/HTTPSの公開URLで開いてください。",
        );
      report.textContent = lines.join("\n") + "\n接続確認中…";
      try {
        const checks = await Promise.all(
          [
            ["認証API", "/auth/v1/settings"],
            ["カードDB", "/rest/v1/card_catalog?select=id&limit=1"],
          ].map(async ([label, path]) => {
            if (
              label === "カードDB" &&
              (!authorized || !session?.access_token)
            ) {
              return "管理DB：管理者ログイン・二段階認証の完了後に確認します。";
            }
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 8000);
            try {
              const response = await fetch(config.supabaseUrl + path, {
                headers: {
                  apikey: config.supabaseKey,
                  ...(label === "カードDB" && session?.access_token
                    ? { Authorization: "Bearer " + session.access_token }
                    : {}),
                },
                signal: controller.signal,
                cache: "no-store",
              });
              const jsonType = (
                response.headers.get("content-type") || ""
              ).includes("application/json");
              return (
                label +
                "：HTTP " +
                response.status +
                (response.ok && jsonType
                  ? "（接続成功）"
                  : "（応答を確認してください）")
              );
            } catch (error) {
              return (
                label +
                "：" +
                (/abort/i.test(error?.name || "")
                  ? "8秒でタイムアウト"
                  : "通信失敗（" + (error?.message || "不明") + "）")
              );
            } finally {
              clearTimeout(timer);
            }
          }),
        );
        report.textContent = [
          ...lines,
          ...checks,
          "両方が接続成功なら、再ログインし、表示されるエラーとこの診断結果を確認してください。",
          "通信失敗の場合はF12 → Console / Networkのエラーを確認してください。別のブラウザや回線でも比較できます。",
        ].join("\n");
      } finally {
        button.disabled = false;
      }
    };
    $("admin-login").onsubmit = async (e) => {
      e.preventDefault();
      if ($("admin-submit").disabled) return;
      const password = $("admin-password").value;
      $("admin-submit").disabled = true;
      $("admin-auth-message").textContent = "";
      try {
        const identifier = $("admin-email").value.normalize("NFKC").trim();
        let email = identifier.toLowerCase();
        if (!identifier.includes("@")) {
          throw Error(
            "運営用DBに作成した管理者のメールアドレスを入力してください。",
          );
        }
        const captcha = await window.CARD_CAPTCHA.options("admin", $("admin-submit"));
        const { data, error } = await db.auth.signInWithPassword({
          email,
          password,
          options: captcha,
        });
        $("admin-password").value = "";
        if (error) throw error;
        await checkAccess(data.session);
      } catch (e) {
        $("admin-auth-message").textContent = /invalid login/i.test(e.message)
          ? "メールアドレスまたはパスワードが正しくありません。"
          : errorText(e);
      } finally {
        $("admin-submit").disabled = false;
      }
    };
    $("admin-logout").onclick = async () => {
      adminPresenceLoggingOut = true;
      const logoutSession = session;
      const presenceLogout = adminPresencePending.catch(() => {});
      // Clear private DOM immediately, including when the server is unavailable.
      generation++;
      session = null;
      hidePrivateData();
      try {
        await presenceLogout;
        const { error } = await db.auth.signOut({ scope: "local" });
        if (error) {
          $("admin-auth-message").textContent = errorText(error);
        } else {
          await recordAdminConfirmedLogout(logoutSession);
        }
      } catch (error) {
        $("admin-auth-message").textContent = errorText(error);
      }
    };
    $("admin-query").oninput = () => {
      cardPage = 1;
      renderCards();
    };
    $("admin-game").onchange = () => {
      cardPage = 1;
      renderCards();
    };
    $("admin-missing").onchange = () => {
      cardPage = 1;
      renderCards();
    };
    $("admin-card-list").onclick = (e) => {
      const b = e.target.closest("[data-edit]");
      if (b) openEditor(b.dataset.edit);
      const deleting = e.target.closest("[data-card-delete]");
      if (deleting) {
        const card = baseCards.find(
          (c) => c.id === deleting.dataset.cardDelete,
        );
        if (card) void deleteCatalogEntry("card", combined(card), deleting);
      }
      const draft = e.target.closest("[data-pending-edit]");
      if (draft) openPending(draft.dataset.pendingEdit);
    };
    $("card-prev").onclick = () => {
      cardPage--;
      renderCards();
    };
    $("card-next").onclick = () => {
      cardPage++;
      renderCards();
    };
    $("user-prev").onclick = () => {
      if (userPage <= 1) return;
      userPage--;
      loadUsers();
    };
    $("user-next").onclick = () => {
      if (userPage * 100 >= usersTotal) return;
      userPage++;
      loadUsers();
    };
    $("edit-form").onsubmit = saveEditor;
    $("edit-close").onclick = () => $("edit-dialog").close();
    $("override-remove").onclick = () => $("confirm-dialog").showModal();
    $("confirm-cancel").onclick = () => $("confirm-dialog").close();
    $("confirm-remove").onclick = async () => {
      if (!authorized || !editing) return;
      const current = generation,
        id = editing.id;
      $("confirm-remove").disabled = true;
      try {
        const { error } = await db
          .from("card_catalog_overrides")
          .delete()
          .eq("card_id", id);
        if (error) throw error;
        if (current !== generation || !authorized) return;
        invalidateCatalog();
        overrides.delete(id);
        $("confirm-dialog").close();
        $("edit-dialog").close();
        renderCards();
        message("修正を解除しました。");
      } catch (e) {
        if (current === generation) message(e.message);
      } finally {
        $("confirm-remove").disabled = false;
      }
    };
    $("reload-cards").onclick = () => loadCards(true);
    $("reload-users").onclick = loadUsers;
    $("reload-logs").onclick = loadLogs;
    document
      .querySelectorAll("[data-page]")
      .forEach((b) => (b.onclick = () => showPage(b.dataset.page)));
    db.auth.onAuthStateChange((event, next) => {
      if (event === "SIGNED_OUT") {
        try { sessionStorage.removeItem(adminReloadKey); } catch {}
        warnAdminLogin();
        generation++;
        session = null;
        hidePrivateData();
      } else if (["SIGNED_IN", "TOKEN_REFRESHED"].includes(event) && next) {
        if (
          next.user.id === session?.user?.id &&
          (!authorized || sessionAal(next) === "aal2")
        ) {
          session = next;
        } else {
          generation++;
          session = next;
          hidePrivateData({ checkingAccess: true });
          setTimeout(() => {
            if (session?.user?.id === next.user.id)
              checkAccess(next).catch((e) => {
                $("admin-auth-message").textContent = errorText(e);
              });
          }, 0);
        }
      }
    });

    async function contactRequest(
      action,
      {
        body,
        page = contactPage,
        status = $("contact-status-filter").value,
      } = {},
    ) {
      if (!authorized || !session) throw Error("ログインし直してください。");
      if (action === "delete-user" && body?.database) {
        if (!window.CARD_ADMIN_SHARDS)
          throw Error("DB管理機能を再読み込みしてください。");
        return window.CARD_ADMIN_SHARDS.deleteUser(body);
      }
      let name,
        args = {};
      if (action === "summary") name = "card_admin_contact_summary";
      else if (action === "list") {
        name = "card_admin_contact_list";
        args = { p_offset: (page - 1) * 50, p_status: status };
      } else if (action === "status") {
        name = "card_admin_contact_status";
        args = { p_id: body.id, p_status: body.status };
      } else if (action === "delete-user") {
        name = "card_admin_delete_account";
        args = { p_target: body.user_id, p_confirmation: body.confirmation };
      } else throw Error("無効な操作です。");
      const { data, error } = await db.rpc(name, args);
      if (error) throw error;
      return action === "delete-user" ? { deleted: data === true } : data;
    }
    async function loadContacts() {
      if (!authorized) return;
      const current = generation,
        page = contactPage,
        status = $("contact-status-filter").value,
        request = ++contactsRequest;
      message("お問い合わせを読み込み中…");
      try {
        const { messages } = await contactRequest("list", { page, status });
        if (
          current !== generation ||
          request !== contactsRequest ||
          page !== contactPage ||
          status !== $("contact-status-filter").value ||
          !authorized
        )
          return;
        const categories = {
          question: "使い方についての質問",
          correction: "カード情報の修正・追加依頼",
          coordinate: "コーデ情報の修正・追加依頼",
          bug: "不具合についての報告",
          feature: "機能追加依頼",
          other: "その他",
          deletion: "削除申請（旧分類）",
        };
        if (!Array.isArray(messages))
          throw Error("お問い合わせ関数の応答形式を確認してください。");
        let replyError = false;
        let replies = [];
        try {
          replies = await adminRPC("card_admin_contact_reply_list", {
            p_contact_ids: messages.map((row) => row.id),
          });
          if (!Array.isArray(replies))
            throw Error("返信の形式を確認してください。");
        } catch {
          replyError = true;
          replies = [];
        }
        if (
          current !== generation ||
          request !== contactsRequest ||
          !authorized ||
          page !== contactPage ||
          status !== $("contact-status-filter").value
        )
          return;
        contactReplyRows = new Map(replies.map((row) => [row.contact_id, row]));
        contactRows = new Map(messages.map((row) => [row.id, row]));
        $("contact-list").innerHTML = messages
          .map(
            (row) =>
              `<details class="contact-message status-${["new", "working", "done"].includes(row.status) ? row.status : "new"}"><summary><span class="status-label">${{ new: "未対応", working: "対応中", done: "対応済み" }[row.status] || "未対応"}</span><h2>${esc(categories[row.category] || "お問い合わせ")}${["correction", "coordinate"].includes(row.category) ? `<br><small>対象シリーズ：${esc(typeof row.series === "string" && row.series.trim() ? row.series : "未記録")}</small>` : ""}</h2><time>${esc(timestamp(row.created_at))}</time></summary><p class="contact-meta"><span class="contact-database">${esc(row.database_label || "")}</span><br>${esc(row.name || "お名前未記入")}<br>${esc(row.album_id ? "アルバムID：" + row.album_id : row.email)}<br>${esc(timestamp(row.created_at))}</p><p class="contact-id">受付番号：${esc(row.id)}</p><div class="message-body">${esc(row.message)}</div><div class="contact-actions"><select aria-label="対応状況" data-contact-status="${esc(row.id)}">${[
                ["new", "未対応"],
                ["working", "対応中"],
                ["done", "対応済み"],
              ]
                .map(
                  ([value, label]) =>
                    `<option value="${value}" ${row.status === value ? "selected" : ""}>${label}</option>`,
                )
                .join(
                  "",
                )}</select><button data-contact-save="${esc(row.id)}">状態を保存</button>${row.status === "done" ? `<button type="button" class="danger-button" data-contact-delete="${esc(row.id)}">削除</button>` : ""}</div>${contactReplyMarkup(row.id, replyError)}</details>`,
          )
          .join("");
        $("contact-page").textContent = contactPage + "ページ";
        $("contact-prev").disabled = contactPage === 1;
        $("contact-next").disabled = messages.length < 50;
        message(messages.length ? "" : "お問い合わせはありません。");
        refreshContactNotification();
      } catch (error) {
        if (current === generation && request === contactsRequest && authorized)
          message(errorText(error));
      }
    }
    $("reload-contacts").onclick = loadContacts;
    $("contact-status-filter").onchange = () => {
      contactPage = 1;
      loadContacts();
    };
    $("contact-prev").onclick = () => {
      contactPage--;
      loadContacts();
    };
    $("contact-next").onclick = () => {
      contactPage++;
      loadContacts();
    };
    $("contact-list").onclick = async (event) => {
      const replyButton = event.target.closest("[data-contact-reply]");
      if (replyButton) {
        if (!requireAdminAction()) return;
        const info = contactReplyRows.get(replyButton.dataset.contactReply);
        if (!info?.can_reply) return;
        contactReplyEditing = {
          id: info.contact_id,
          revision: info.reply?.revision || null,
        };
        $("contact-reply-reference").textContent =
          "受付番号：" + info.contact_id;
        $("contact-reply-body").value = info.reply?.body || "";
        $("contact-reply-status").textContent = "";
        $("contact-reply-save").textContent = info.reply
          ? "変更を保存"
          : "返信を送信";
        $("contact-reply-delete").hidden = !info.reply;
        $("contact-reply-delete-confirm").hidden = true;
        $("contact-reply-dialog").showModal();
        $("contact-reply-body").focus();
        return;
      }
      const remove = event.target.closest("[data-contact-delete]");
      if (remove && requireAdminAction()) {
        const row = contactRows.get(remove.dataset.contactDelete);
        if (row?.status === "done") {
          contactDeleting = row;
          $("contact-delete-status").textContent = "";
          $("contact-delete-dialog").showModal();
        }
        return;
      }
      const button = event.target.closest("[data-contact-save]");
      if (!button || !authorized) return;
      const current = generation;
      button.disabled = true;
      try {
        const select = button
          .closest(".contact-message")
          .querySelector("[data-contact-status]");
        await contactRequest("status", {
          method: "POST",
          body: { id: button.dataset.contactSave, status: select.value },
        });
        if (current === generation && authorized) {
          message("対応状況を保存しました。");
          notificationFetchedAt = 0;
          await loadContacts();
        }
      } catch (error) {
        if (current === generation) message(errorText(error));
      } finally {
        button.disabled = false;
      }
    };

    async function refreshContactNotification(force = false) {
      if (
        !authorized ||
        notificationBusy ||
        (!force &&
          notificationFetchedAt &&
          Date.now() - notificationFetchedAt < 300000)
      )
        return;
      notificationBusy = true;
      const current = generation;
      try {
        const result = await contactRequest("summary");
        if (current !== generation || !authorized) return;
        notificationFetchedAt = Date.now();
        const count = Math.max(0, Number(result.new_count) || 0);
        $("contact-alert").hidden = count === 0;
        $("contact-alert").textContent = "● " + (count > 99 ? "99+" : count);
        $("contact-alert").setAttribute(
          "aria-label",
          "未対応のお問い合わせ " + count + "件",
        );
      } catch {
        /* 一覧では取得エラーを表示。通知だけの失敗で画面を遮りません。 */
      } finally {
        notificationBusy = false;
      }
    }
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        refreshContactNotification();
        if (!$("admin-cards").hidden) refreshSyncProgress();
      }
    });
    $("user-list").onclick = (event) => {
      const button = event.target.closest("[data-delete-user]");
      if (!button || !authorized || button.disabled) return;
      deletingUser = userRows.get(button.dataset.deleteUser);
      if (!deletingUser) return;
      deletingUser = {
        ...deletingUser,
        database_key: window.CARD_ADMIN_SHARDS?.usersDatabase() || "main",
      };
      $("delete-user-label").textContent =
        (deletingUser.nickname || "未設定") +
        " ／ " +
        (deletingUser.album_id || "ID未発行") +
        " ／ 登録先：" +
        (deletingUser.database_key === "main"
          ? "本体"
          : deletingUser.database_key);
      $("delete-user-ack").checked = false;
      $("delete-user-confirm").disabled = true;
      $("delete-user-message").textContent = "";
      $("delete-user-dialog").showModal();
    };
    let deleteBusy = false;
    for (const id of ["delete-user-close", "delete-user-cancel"])
      $(id).onclick = () => {
        if (!deleteBusy) $("delete-user-dialog").close();
      };
    $("delete-user-dialog").addEventListener("cancel", (e) => {
      if (deleteBusy) e.preventDefault();
    });
    $("delete-user-ack").onchange = () => {
      $("delete-user-confirm").disabled =
        deleteBusy || !$("delete-user-ack").checked;
    };
    $("delete-user-confirm").onclick = async () => {
      if (
        !authorized ||
        !deletingUser ||
        !$("delete-user-ack").checked ||
        deleteBusy
      )
        return;
      deleteBusy = true;
      $("delete-user-confirm").disabled = true;
      $("delete-user-message").textContent = "削除中…";
      const current = generation;
      try {
        await contactRequest("delete-user", {
          method: "POST",
          body: {
            user_id: deletingUser.id,
            confirmation: "DELETE_ACCOUNT",
            database: deletingUser.database_key,
            album_id: deletingUser.album_id,
          },
        });
        if (current !== generation || !authorized) return;
        $("delete-user-dialog").close();
        deletingUser = null;
        await loadUsers();
        refreshContactNotification(true);
        message("アカウントと関連情報を削除しました。");
      } catch (error) {
        if (current === generation)
          $("delete-user-message").textContent = errorText(error);
      } finally {
        deleteBusy = false;
        $("delete-user-confirm").disabled = !$("delete-user-ack").checked;
      }
    };
    $("force-sync").onclick = async () => {
      await loadCards(true);
      await refreshSyncProgress();
    };
    async function refreshSyncProgress() {
      if (!authorized || $("admin-cards").hidden) return;
      const data = window.PUBLIC_CATALOG_CACHE.peek();
      $("sync-progress-status").textContent =
        "SQLで追加・更新したカード情報を表示しています。";
      $("sync-progress-counts").textContent = data
        ? "登録カード " + data.cards.length + "枚"
        : "未確認";
      $("sync-progress-time").textContent = data
        ? "最終更新：" + timestamp(data.state?.updated_at)
        : "";
    }
    $("refresh-sync-progress").onclick = async () => {
      await loadCards(true);
      await refreshSyncProgress();
    };

    function formatBytes(value) {
      const bytes = Number(value);
      if (!Number.isFinite(bytes) || bytes < 0) return "未取得";
      return bytes < 1000000
        ? (bytes / 1000).toFixed(1) + " KB"
        : bytes < 1000000000
          ? (bytes / 1000000).toFixed(2) + " MB"
          : (bytes / 1000000000).toFixed(2) + " GB";
    }
    function metricCard(label, value, note = "") {
      return `<div class="usage-metric"><span>${esc(label)}</span><strong>${esc(value)}</strong>${note ? `<small>${esc(note)}</small>` : ""}</div>`;
    }
    function quotaCard(label, value, limit) {
      if (value === null)
        return metricCard(label, "未取得", "無料枠 " + formatBytes(limit));
      const percent = Math.max(0, (Number(value) / limit) * 100);
      const tone =
        percent >= 90 ? "quota-danger" : percent >= 80 ? "quota-warning" : "";
      return `<div class="usage-metric ${tone}"><span>${esc(label)}</span><strong>${esc(formatBytes(value))}</strong><small>無料枠 ${esc(formatBytes(limit))} ／ ${percent.toFixed(1)}%</small><div class="quota-bar"><i style="width:${Math.min(100, percent)}%"></i></div></div>`;
    }
    let usageFlight = null,
      usageEpoch = 0;
    function invalidateUsage() {
      usageSnapshot = null;
      usageFetchedAt = 0;
      usageEpoch++;
      usageFlight = null;
    }
    async function getUsageSnapshot() {
      if (!authorized) throw Error("ログインしてください");
      if (usageSnapshot && Date.now() - usageFetchedAt < 60000)
        return usageSnapshot;
      if (usageFlight) return usageFlight;
      const current = generation,
        epoch = usageEpoch;
      const flight = (async () => {
        const { data, error } = await db.rpc("card_admin_usage");
        if (error) throw error;
        if (!authorized || generation !== current || epoch !== usageEpoch)
          throw Error("状態が更新されました。もう一度確認してください。");
        usageSnapshot = data;
        usageFetchedAt = Date.now();
        return data;
      })();
      usageFlight = flight;
      try {
        return await flight;
      } finally {
        if (usageFlight === flight) usageFlight = null;
      }
    }
    async function loadUsage() {
      if (window.CARD_ADMIN_SHARDS?.loadUsage)
        return window.CARD_ADMIN_SHARDS.loadUsage();
      if (!authorized || usageBusy) return;
      usageBusy = true;
      const current = generation;
      $("reload-usage").disabled = true;
      message("使用状況を確認中…");
      try {
        const data = await getUsageSnapshot();
        if (current !== generation || !authorized) return;
        $("usage-cards").innerHTML =
          quotaCard("DB全体の容量", data.database_bytes, 500000000) +
          quotaCard("ストレージ", data.storage_bytes, 1000000000) +
          metricCard(
            "登録アカウント",
            Number(data.accounts).toLocaleString() + "件",
          ) +
          metricCard("登録カード", Number(data.cards).toLocaleString() + "枚") +
          metricCard(
            "所持記録",
            Number(data.ownership_records).toLocaleString() + "件",
          ) +
          metricCard(
            "DB接続",
            Number(data.connections).toLocaleString() + "件",
          );
        $("usage-measured").textContent =
          "確認日時：" + timestamp(data.measured_at);
        $("usage-tables").innerHTML = (data.tables || [])
          .map(
            (t) =>
              `<tr><td>${esc(t.schema)}.${esc(t.name)}</td><td>${esc(formatBytes(t.bytes))}</td><td>${Number(t.estimated_rows).toLocaleString()}</td></tr>`,
          )
          .join("");
        $("supabase-usage-link").href =
          "https://supabase.com/dashboard/project/" +
          new URL(config.supabaseUrl).hostname.split(".")[0] +
          "/settings/usage";
        message("");

        if (!$("traffic-message").textContent)
          $("traffic-message").textContent =
            "通信統計はボタンを押して確認できます。";
      } catch (error) {
        if (current === generation && authorized) message(errorText(error));
      } finally {
        usageBusy = false;
        $("reload-usage").disabled = false;
      }
    }

    $("reload-usage-details").onclick = async () => {
      if (!authorized || detailsBusy) return;
      if (Date.now() - detailsFetchedAt < 60000) {
        $("usage-details-message").textContent =
          "直前の確認結果を表示しています。再確認は1分後にできます。";
        return;
      }
      detailsBusy = true;
      $("reload-usage-details").disabled = true;
      const current = generation;
      $("usage-details-message").textContent = "詳しい使用状況を確認中…";
      try {
        const { data, error } = await db.rpc("card_admin_usage_details");
        if (error) throw error;
        if (!authorized || current !== generation) return;
        detailsFetchedAt = Date.now();

        const a = data.accounts,
          o = data.ownership,
          d = data.db_stats || {};
        $("usage-detail-cards").innerHTML =
          metricCard("7日以内の新規登録", a.registered_7d + "件") +
          metricCard("7日以内のログイン", a.signed_in_7d + "人") +
          metricCard("30日以内のログイン", a.signed_in_30d + "人") +
          metricCard("所持カード合計", o.quantity + "枚") +
          metricCard("所持記録のある利用者", o.owners + "人") +
          metricCard(
            "DB接続状態",
            data.sessions.map((s) => s.state + "：" + s.count).join(" ／ "),
          );
        const total = Number(d.blocks_read) + Number(d.blocks_hit);
        $("usage-detail-stats").innerHTML =
          metricCard(
            "DBバッファのヒット率",
            total
              ? ((100 * Number(d.blocks_hit)) / total).toFixed(2) + "%"
              : "未計測",
          ) +
          metricCard(
            "確定トランザクション",
            Number(d.commits || 0).toLocaleString(),
          ) +
          metricCard(
            "ロールバック",
            Number(d.rollbacks || 0).toLocaleString(),
          ) +
          metricCard(
            "デッドロック",
            Number(d.deadlocks || 0).toLocaleString(),
          ) +
          metricCard("一時ファイル書き込み", formatBytes(d.temp_bytes || 0)) +
          metricCard(
            "挿入／更新／削除行",
            [d.rows_inserted, d.rows_updated, d.rows_deleted]
              .map((n) => Number(n || 0).toLocaleString())
              .join(" ／ "),
          );
        $("usage-detail-period").textContent =
          "DB統計はリセット以降の累計です（月間使用量ではありません）。リセット：" +
          timestamp(d.stats_reset);
        $("usage-detail-tables").innerHTML = data.tables
          .map(
            (t) =>
              `<tr><td>${esc(t.schema + "." + t.name)}</td><td>${esc(formatBytes(t.total_bytes))}</td><td>${esc(formatBytes(t.table_bytes))}</td><td>${esc(formatBytes(t.index_bytes))}</td><td>${Number(t.live_rows).toLocaleString()}</td><td>${Number(t.dead_rows).toLocaleString()}</td><td>${esc(timestamp(t.last_autovacuum))}</td></tr>`,
          )
          .join("");
        $("usage-detail-cron").innerHTML =
          (data.cron || [])
            .map(
              (j) =>
                `<p>${esc(j.jobname)} · ${j.active ? "有効" : "停止"} · 実行 ${Number(j.runs)}回 ／ 失敗 ${Number(j.failed)}回 · 最終 ${esc(timestamp(j.latest))}</p>`,
            )
            .join("") || "未取得";
        const h = data.http;
        $("usage-detail-http").innerHTML = h
          ? metricCard("保存済み結果", h.retained + "件") +
            metricCard("HTTP成功", h.success + "件") +
            metricCard("HTTP失敗・時間切れ", h.errors + "件") +
            metricCard(
              "集計期間",
              timestamp(h.oldest) + "〜" + timestamp(h.latest),
            )
          : metricCard("HTTP結果", "未取得");
        $("usage-details-message").textContent =
          "確認日時：" + timestamp(data.measured_at);
      } catch (error) {
        if (authorized && current === generation)
          $("usage-details-message").textContent = errorText(error);
      } finally {
        detailsBusy = false;
        $("reload-usage-details").disabled = false;
      }
    };

    const trafficInterval = 300000;
    const trafficWindow = 12;
    const trafficClock = new Intl.DateTimeFormat("ja-JP", {
      timeZone: "Asia/Tokyo",
      hour: "2-digit",
      minute: "2-digit",
    });
    const trafficBucket = (time) => Math.floor(time / trafficInterval) * trafficInterval;
    const trafficHistory = new Map();
    let trafficLoadedAt = 0, trafficPending = null, trafficTimer = null;
    function trafficKey() {
      return "card-album:db-traffic:" + config.supabaseUrl + ":" + session?.user?.id;
    }
    function readTrafficHistory(key) {
      if (trafficHistory.has(key)) return trafficHistory.get(key);
      try {
        const data = JSON.parse(sessionStorage.getItem(key) || "[]");
        if (Array.isArray(data)) return data;
      } catch {}
      return [];
    }
    function drawTrafficHistory(result) {
      const key = trafficKey();
      const now = trafficBucket(Date.now());
      const oldest = now - (trafficWindow - 1) * trafficInterval;
      const points = new Map(
        readTrafficHistory(key)
          .filter((point) => Number.isFinite(point?.time) &&
            Number.isInteger(point?.count) && point.count >= 0 &&
            trafficBucket(point.time) >= oldest && trafficBucket(point.time) <= now)
          .map((point) => [trafficBucket(point.time), point]),
      );
      if (result) {
        const time = Date.parse(result.measured_at);
        const count = result.database?.connections == null ? NaN : Number(result.database.connections);
        const bin = trafficBucket(time);
        if (bin >= oldest && bin <= now && Number.isInteger(count) && count >= 0)
          points.set(bin, { time, count });
        const data = [...points.values()];
        trafficHistory.set(key, data);
        try {
          sessionStorage.setItem(key, JSON.stringify(data));
        } catch {}
      }
      const max = Math.max(1, ...[...points.values()].map((point) => point.count));
      const rows = [], bars = [];
      for (let bin = oldest; bin <= now; bin += trafficInterval) {
        const point = points.get(bin);
        const label = trafficClock.format(bin);
        bars.push(`<div class="traffic-bin"><span>${point?.count ?? "—"}</span><span class="traffic-bar${point ? "" : " missing"}" style="--bar-height:${point ? Math.max(3, point.count / max * 100) : 0}%"></span><small>${label}</small></div>`);
        rows.push(`<tr><td>${label}</td><td>${point ? esc(timestamp(new Date(point.time).toISOString())) : "未取得"}</td><td>${point?.count ?? "—"}</td></tr>`);
      }
      $("traffic-history-chart").innerHTML = bars.join("");
      $("traffic-history-rows").innerHTML = rows.join("");
    }
    function canSampleTraffic() {
      return authorized && !$("admin-usage").hidden && !document.hidden &&
        navigator.onLine !== false && $("traffic-auto").checked;
    }
    function scheduleTraffic() {
      clearTimeout(trafficTimer);
      if (!canSampleTraffic()) return;
      const delay = Math.max(0, trafficLoadedAt + trafficInterval - Date.now());
      trafficTimer = setTimeout(() => {
        if (canSampleTraffic()) void loadTraffic();
      }, delay);
    }
    async function loadTraffic(current = generation) {
      if (!authorized || trafficPending) return;
      if (navigator.onLine === false) {
        $("traffic-message").textContent = "この端末はオフラインです。前回の取得結果を保持しています。";
        return;
      }
      if (trafficLoadedAt && Date.now() - trafficLoadedAt < trafficInterval) {
        const next = trafficClock.format(trafficLoadedAt + trafficInterval);
        $("traffic-message").textContent = `次に取得できる時刻は ${next} です。前回の取得結果を表示しています。`;
        scheduleTraffic();
        return;
      }
      const pending = {};
      trafficPending = pending;
      // Apply the same interval after success or failure.
      trafficLoadedAt = Date.now();
      clearTimeout(trafficTimer);
      $("reload-traffic").disabled = true;
      $("traffic-message").textContent = "通信統計を確認中…";
      try {
        const { data: result, error } = await db.rpc(
          "card_admin_database_traffic",
        );
        if (error) throw error;
        if (current !== generation || !authorized) return;
        if (!result?.database) throw Error("DB統計の応答を確認してください。");
        drawTrafficHistory(result);
        const stats = result.database;
        const number = (value) => (Number(value) || 0).toLocaleString();
        $("traffic-totals").innerHTML =
          metricCard(
            "DBコミット",
            number(stats.commits) + "回",
            "APIリクエスト数とは異なります",
          ) +
          metricCard("DBロールバック", number(stats.rollbacks) + "回") +
          metricCard("現在の接続", number(stats.connections) + "接続") +
          metricCard("更新した行", number(stats.rows_updated) + "行") +
          metricCard("追加した行", number(stats.rows_inserted) + "行") +
          metricCard("削除した行", number(stats.rows_deleted) + "行");
        const http = result.http;
        if (http) {
          $("traffic-totals").innerHTML +=
            metricCard(
              "DB発HTTP・成功",
              number(http.success) + "件",
              "保持されている応答のみ",
            ) +
            metricCard(
              "DB発HTTP・エラー",
              number(http.errors) + "件",
              "保持されている応答のみ",
            );
        }
        $("traffic-message").textContent =
          "DB統計の取得成功 ／ 取得日時：" +
          timestamp(result.measured_at) +
          (stats.stats_reset
            ? " ／ DB統計の集計開始：" + timestamp(stats.stats_reset)
            : " ／ DB統計の集計開始日時は未取得") +
          (http?.oldest
            ? " ／ HTTP記録：" +
              timestamp(http.oldest) +
              "〜" +
              timestamp(http.latest)
            : "");
        $("traffic-chart").innerHTML = (result.sessions || [])
          .map((row) =>
            metricCard(
              {
                active: "処理中",
                idle: "待機中",
                "idle in transaction": "トランザクション待機",
              }[row.state] || row.state,
              number(row.count) + "接続",
            ),
          )
          .join("");
      } catch (error) {
        if (current === generation && authorized)
          $("traffic-message").textContent = "DB統計の取得に失敗しました。 " + errorText(error);
      } finally {
        if (trafficPending === pending) {
          trafficPending = null;
          $("reload-traffic").disabled = false;
          scheduleTraffic();
        }
      }
    }
    $("reload-traffic").onclick = () => loadTraffic();
    $("traffic-auto").onchange = scheduleTraffic;
    document.addEventListener("admin-page-changed", (event) => {
      if (authorized && event.detail.page === "usage") drawTrafficHistory();
      scheduleTraffic();
    });
    document.addEventListener("visibilitychange", scheduleTraffic);
    window.addEventListener("online", scheduleTraffic);
    window.addEventListener("offline", scheduleTraffic);
    $("reload-usage").onclick = () => {
      invalidateUsage();
      return loadUsage();
    };
    let verseAdminPage = 0,
      verseHistoryPage = 0,
      verseRequest = 0,
      verseHistoryRequest = 0;
    let verseRows = new Map(),
      verseEditing = null,
      verseSaving = false;
    let contactRows = new Map(),
      contactDeleting = null,
      contactDeleteBusy = false,
      contactReplyRows = new Map(),
      contactReplyEditing = null,
      contactReplyBusy = false;
    function contactReplyMarkup(id, failed) {
      const info = contactReplyRows.get(id);
      if (failed || !info)
        return '<section class="contact-reply-section"><p>返信を取得できません。設定SQLの実行後、一覧を更新してください。</p></section>';
      if (!info.can_reply)
        return '<section class="contact-reply-section"><p>未ログインのお問い合わせのため、お知らせでの返信はできません。</p></section>';
      const reply = info.reply;
      return `<section class="contact-reply-section"><h3><span class="contact-reply-tag">返信</span>お問い合わせへの返信</h3>${reply ? `<p class="contact-reply-date">返信日時：${esc(timestamp(reply.created_at))}${reply.updated_at !== reply.created_at ? `<br>更新日時：${esc(timestamp(reply.updated_at))}` : ""}</p><div class="message-body">${esc(reply.body)}</div>` : "<p>まだ返信していません。</p>"}<button type="button" data-contact-reply="${esc(id)}">${reply ? "返信を編集・削除" : "返信する"}</button></section>`;
    }
    function closeContactReply() {
      if (contactReplyBusy) return;
      $("contact-reply-dialog").close();
      contactReplyEditing = null;
      $("contact-reply-body").value = "";
    }
    $("contact-reply-close").onclick = closeContactReply;
    $("contact-reply-dialog").addEventListener("cancel", (event) => {
      event.preventDefault();
      closeContactReply();
    });
    $("contact-reply-delete").onclick = () => {
      $("contact-reply-delete-confirm").hidden = false;
    };
    $("contact-reply-delete-cancel").onclick = () => {
      $("contact-reply-delete-confirm").hidden = true;
    };
    async function saveContactReply(deleting = false) {
      if (!requireAdminAction() || contactReplyBusy || !contactReplyEditing)
        return;
      const editing = { ...contactReplyEditing },
        current = generation;
      const body = $("contact-reply-body").value.trim();
      if (!deleting && (!body || [...body].length > 4000)) {
        $("contact-reply-status").textContent =
          "返信は1〜4000文字で入力してください。";
        return;
      }
      contactReplyBusy = true;
      const controls = [
        ...$("contact-reply-dialog").querySelectorAll("button,textarea"),
      ];
      controls.forEach((node) => {
        node.disabled = true;
      });
      $("contact-reply-status").textContent = deleting ? "削除中…" : "保存中…";
      try {
        const args = {
          p_contact_id: editing.id,
          p_expected_revision: editing.revision,
        };
        if (!deleting) args.p_body = body;
        await adminRPC(
          deleting
            ? "card_admin_contact_reply_delete"
            : "card_admin_contact_reply_save",
          args,
        );
        if (current !== generation || !authorized) return;
        $("contact-reply-dialog").close();
        contactReplyEditing = null;
        $("contact-reply-body").value = "";
        await loadContacts();
        if (current === generation && authorized)
          message(
            deleting
              ? "返信を削除しました。本人のお知らせからも削除されます。"
              : "返信を保存しました。本人のお知らせに表示されます。",
          );
      } catch (error) {
        if (current === generation && authorized)
          $("contact-reply-status").textContent = errorText(error);
      } finally {
        contactReplyBusy = false;
        controls.forEach((node) => {
          node.disabled = false;
        });
      }
    }
    $("contact-reply-form").onsubmit = (event) => {
      event.preventDefault();
      saveContactReply(false);
    };
    $("contact-reply-delete-execute").onclick = () => saveContactReply(true);
    const jstInput = (value) =>
      new Date(new Date(value).getTime() + 9 * 3600000)
        .toISOString()
        .slice(0, 19);
    function warnAdminLogin(text = "ログインしてください") {
      const warning = $("admin-warning");
      warning.textContent = text;
      warning.hidden = false;
      clearTimeout(warnAdminLogin.timer);
      warnAdminLogin.timer = setTimeout(() => {
        warning.hidden = true;
      }, 6000);
    }
    let forcingLogin = false;
    function requireAdminAction() {
      if (authorized && session?.user?.id) return true;
      warnAdminLogin();
      $("admin-app").hidden = true;
      $("admin-nav").hidden = true;
      $("admin-auth").hidden = false;
      for (const dialog of document.querySelectorAll("dialog[open]"))
        dialog.close();
      history.replaceState(null, "", "#login");
      window.scrollTo({ top: 0, behavior: "instant" });
      return false;
    }
    forceAdminLogin = () => {
      if (forcingLogin || !authorized) return;
      forcingLogin = true;
      generation++;
      session = null;
      hidePrivateData();
      requireAdminAction();
      void db.auth
        .signOut({ scope: "local" })
        .catch(() => {})
        .finally(() => {
          forcingLogin = false;
        });
    };
    document.addEventListener(
      "click",
      (event) => {
        if (
          event.target.closest(
            "#admin-app button,#admin-nav button,dialog button",
          ) &&
          !requireAdminAction()
        ) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      },
      true,
    );
    document.addEventListener(
      "submit",
      (event) => {
        if (
          event.target.closest("#admin-app,dialog") &&
          !requireAdminAction()
        ) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      },
      true,
    );
    async function adminRPC(name, args = {}) {
      if (!requireAdminAction()) throw Error("ログインしてください");
      const current = generation;
      const { data, error } = await db.rpc(name, args);
      if (error) throw error;
      if (!authorized || current !== generation)
        throw Error("ログインしてください");
      return data;
    }
    async function deleteCatalogEntry(kind, item, button) {
      if (!requireAdminAction() || button.disabled) return;
      const label = item.name || item.code || item.id;
      const detail =
        kind === "card"
          ? "運営用DBのカード情報・修正情報・公開設定を削除します。登録者DBの所持記録やQRは削除しません。"
          : "運営用DBのコーデ情報・公開設定を削除します。パーツ情報と登録者DBの所持記録・QRは残ります。";
      if (
        !window.confirm(
          `「${label}」を強制削除しますか？\n\n${detail}\nこの操作は元に戻せません。`,
        )
      )
        return;
      const current = generation;
      button.disabled = true;
      try {
        await adminRPC("card_admin_catalog_delete_v2", {
          p_kind: kind,
          p_id: item.id,
        });
        if (generation !== current || !authorized) return;
        if (kind === "card") {
          invalidateCatalog();
          baseCards = baseCards.filter((c) => c.id !== item.id);
          overrides.delete(item.id);
          renderCards();
          await loadCards(true);
        } else {
          if (verseRows.size === 1 && verseAdminPage > 0) verseAdminPage--;
          await loadVerseAdmin();
        }
        if (generation === current && authorized) message("削除しました。");
      } catch (error) {
        if (generation === current && authorized) message(errorText(error));
      } finally {
        button.disabled = false;
      }
    }
    async function loadVerseAdmin() {
      if (!requireAdminAction()) return;
      const request = ++verseRequest,
        current = generation;
      $("verse-admin-status").textContent = "コーデを読み込み中…";
      try {
        const data = await adminRPC("card_admin_verse_list", {
          p_family: $("verse-admin-family").value,
          p_query: $("verse-admin-query").value.trim(),
          p_offset: verseAdminPage * 24,
          p_limit: 24,
        });
        if (request !== verseRequest || current !== generation || !authorized)
          return;
        verseRows = new Map(
          (data.rows || []).slice(0, 24).map((c) => [c.id, c]),
        );
        $("verse-admin-list").innerHTML = [...verseRows.values()]
          .map(
            (c) =>
              `<article class="admin-card verse-catalog-card">${c.image ? `<img src="${esc(window.CARD_PRIMAGI.image(c.thumbnail || c.image))}" alt="${esc(c.name)}" loading="lazy">` : `<div class="pending-no-image">画像未登録</div>`}<div class="catalog-description"><h2>${esc(c.name)}</h2><p class="muted">${esc([c.code, c.rarity].filter(Boolean).join(" · "))}</p><p class="muted">${c.family === "primagi" ? "プリマジ" : c.family === "onegai" ? "おねがい" : "ひみつ"} · ${c.part_ids.length}部位</p></div><div class="catalog-row-actions"><button type="button" data-verse-admin-edit="${esc(c.id)}">編集</button><button type="button" class="danger" data-verse-admin-delete="${esc(c.id)}">強制削除</button></div></article>`,
          )
          .join("");
        $("verse-admin-prev").disabled = verseAdminPage === 0;
        $("verse-admin-next").disabled = (data.rows || []).length <= 24;
        $("verse-admin-page").textContent = `${verseAdminPage + 1}ページ`;
        $("verse-admin-status").textContent = verseRows.size
          ? `${verseRows.size}コーデを表示`
          : "該当するコーデがありません。";
      } catch (error) {
        if (request === verseRequest && authorized)
          $("verse-admin-status").textContent = errorText(error);
      }
    }
    const verseField = (label, key, value, type = "text") =>
      `<label>${label}<input data-verse-field="${key}" type="${type}" value="${esc(value ?? "")}" ${type === "number" ? 'min="0" max="1000000" step="1"' : 'maxlength="2000"'}></label>`;
    $("verse-admin-list").onclick = (event) => {
      const deleting = event.target.closest("[data-verse-admin-delete]");
      if (deleting) {
        const item = verseRows.get(deleting.dataset.verseAdminDelete);
        if (item) void deleteCatalogEntry("coordinate", item, deleting);
        return;
      }
      const button = event.target.closest("[data-verse-admin-edit]");
      if (!button || !requireAdminAction()) return;
      verseEditing = verseRows.get(button.dataset.verseAdminEdit);
      if (!verseEditing) return;
      renderVerseEditor(verseEditing);
    };
    $("manual-verse-new").onclick = () => {
      if (!requireAdminAction()) return;
      verseEditing = {
        id: null,
        family: "onegai",
        name: "",
        appearances: [],
        parts: ["トップス", "ボトムス", "ワンピ", "シューズ", "アクセ"].map(
          (slot, i) => ({ id: i + 1, slot, codes: [] }),
        ),
      };
      renderVerseEditor(verseEditing);
    };
    function renderVerseEditor(c) {
      $("verse-editor-title").textContent = c.id ? c.name : "コーデを手動追加";
      $("verse-editor-save").textContent = c.id ? "変更を保存" : "コーデを登録";
      $("verse-editor-fields").innerHTML =
        `<fieldset class="verse-edit-coordinate"><legend>フルコーデ</legend>${c.id ? `<p class="muted">ID：${esc(c.id)}</p>` : '<label>シリーズ<select id="manual-verse-family"><option value="onegai">おねがいアイプリバース</option><option value="himitsu">ひみつのアイプリバース</option><option value="primagi">プリマジ</option></select></label>'}<div class="editor-preview verse-editor-preview">${c.image ? `<img src="${esc(window.CARD_PRIMAGI.image(c.image, 900))}" alt="フルコーデ">` : ""}<div class="edit-fields verse-edit-grid">${verseField("コーデ名", "name", c.name)}${verseField("フルコーデコード", "code", c.code)}${verseField("レアリティ", "rarity", c.rarity)}${verseField("画像URL", "image", c.image, "url")}${verseField("一覧画像URL", "thumbnail", c.thumbnail, "url")}</div></div><label>だん・キャンペーン情報（JSON配列）<textarea data-verse-field="appearances" rows="5">${esc(JSON.stringify(c.appearances, null, 2))}</textarea></label></fieldset><h3>構成パーツ</h3>${c.parts.map((p) => `<fieldset data-verse-part="${p.id}"><legend>${esc(p.slot)}${c.id ? ` · ID ${p.id}` : ""}</legend>${c.id ? "" : `<label><input type="checkbox" data-include-part ${p.slot === "ワンピ" ? "" : "checked"}>この部位を登録</label>`}<div class="verse-part-editor">${p.image ? `<img src="${esc(window.CARD_PRIMAGI.image(p.image, 700))}" alt="${esc(p.slot)}" loading="lazy">` : ""}<div class="verse-edit-grid">${verseField("部位", "slot", p.slot)}${verseField(c.family === "primagi" ? "ワッチャ（未確認は空欄）" : "バズパワー（未確認は空欄）", "buzz", p.buzz, "number")}${verseField("コード（カンマ区切り）", "codes", p.codes.join(", "))}${verseField("画像URL", "image", p.image, "url")}</div></div></fieldset>`).join("")}`;
      $("verse-editor-status").textContent = "";
      $("verse-editor-dialog").showModal();
    }
    $("verse-editor-close").onclick = () => {
      if (!verseSaving) $("verse-editor-dialog").close();
    };
    $("verse-editor-dialog").addEventListener("cancel", (e) => {
      if (verseSaving) e.preventDefault();
    });
    $("verse-editor-form").onsubmit = async (event) => {
      event.preventDefault();
      if (!requireAdminAction() || verseSaving || !verseEditing) return;
      verseSaving = true;
      $("verse-editor-save").disabled = true;
      try {
        const values = (root) =>
          Object.fromEntries(
            [...root.querySelectorAll("[data-verse-field]")].map((e) => [
              e.dataset.verseField,
              e.value.trim(),
            ]),
          );
        const target = verseEditing,
          current = generation;
        const coordinate = values(
          document.querySelector(".verse-edit-coordinate"),
        );
        coordinate.appearances = JSON.parse(coordinate.appearances);
        const parts = [
          ...$("verse-editor-fields").querySelectorAll("[data-verse-part]"),
        ]
          .filter(
            (root) =>
              target.id || root.querySelector("[data-include-part]").checked,
          )
          .map((root) => {
            const v = values(root);
            return {
              ...v,
              id: Number(root.dataset.versePart),
              buzz: v.buzz === "" ? null : Number(v.buzz),
              codes: v.codes
                .split(/[,、\n]/)
                .map((x) => x.trim())
                .filter(Boolean),
            };
          });
        if (target.id) {
          await adminRPC("card_admin_verse_save", {
            p_id: target.id,
            p_expected: target.edit_version,
            p_coordinate: coordinate,
            p_parts: parts,
          });
        } else {
          if (!coordinate.name || parts.length === 0)
            throw new Error("コーデ名と構成部位を入力してください。");
          if (!window.confirm(`「${coordinate.name}」を登録しますか？`)) return;
          await adminRPC("card_admin_verse_create_v1", {
            p_family: $("manual-verse-family").value,
            p_coordinate: coordinate,
            p_parts: parts,
          });
        }
        if (current !== generation || !authorized) return;
        $("verse-editor-dialog").close();
        if (target.id) await loadVerseAdmin();
        if (current === generation && authorized)
          message(
            target.id
              ? "コーデとパーツの変更を保存しました。"
              : "コーデを登録しました。",
          );
      } catch (error) {
        if (authorized) $("verse-editor-status").textContent = errorText(error);
      } finally {
        verseSaving = false;
        $("verse-editor-save").disabled = false;
      }
    };
    $("reload-verse").onclick = loadVerseAdmin;
    $("verse-admin-search").onclick = () => {
      verseAdminPage = 0;
      loadVerseAdmin();
    };
    $("verse-admin-family").onchange = () => {
      verseAdminPage = 0;
      loadVerseAdmin();
    };
    $("verse-admin-query").onkeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        verseAdminPage = 0;
        loadVerseAdmin();
      }
    };
    $("verse-admin-prev").onclick = () => {
      verseAdminPage = Math.max(0, verseAdminPage - 1);
      loadVerseAdmin();
    };
    $("verse-admin-next").onclick = () => {
      verseAdminPage++;
      loadVerseAdmin();
    };
    async function loadVerseHistory() {
      if (!requireAdminAction()) return;
      const request = ++verseHistoryRequest;
      try {
        const data = await adminRPC("card_admin_verse_history", {
          p_offset: verseHistoryPage * 20,
          p_limit: 20,
        });
        if (request !== verseHistoryRequest || !authorized) return;
        $("verse-history-list").innerHTML =
          (data.rows || [])
            .slice(0, 20)
            .map((row) => {
              const v = row.after_data || row.before_data || {};
              const changed = [
                ...new Set([
                  ...Object.keys(row.before_data || {}),
                  ...Object.keys(row.after_data || {}),
                ]),
              ].filter(
                (k) =>
                  JSON.stringify(row.before_data?.[k]) !==
                  JSON.stringify(row.after_data?.[k]),
              );
              return `<details class="compact-history"><summary><span class="history-action">${{ INSERT: "追加", UPDATE: "更新", DELETE: "削除" }[row.operation]}</span><strong>${esc(v.name || v.codes?.join(" / ") || row.target_id)}</strong><small>${row.entity === "coordinate" ? "コーデ" : "パーツ"} · ${esc(timestamp(row.recorded_at))}</small></summary><p class="muted">${esc(row.target_id)} · ${esc(changed.map((k) => labels[k] || k).join("、"))}</p></details>`;
            })
            .join("") || '<p class="muted">導入後の履歴はまだありません。</p>';
        $("verse-history-prev").disabled = verseHistoryPage === 0;
        $("verse-history-next").disabled = (data.rows || []).length <= 20;
        $("verse-history-page").textContent = `${verseHistoryPage + 1}ページ`;
      } catch (error) {
        if (authorized) message(errorText(error));
      }
    }
    document.querySelectorAll("[data-import-catalog]").forEach(
      (button) =>
        (button.onclick = () => {
          if (!requireAdminAction()) return;
          const verse = button.dataset.importCatalog === "verse";
          $("card-import-body").hidden = verse;
          $("verse-import-body").hidden = !verse;
          document
            .querySelectorAll("[data-import-catalog]")
            .forEach((b) =>
              b.setAttribute("aria-pressed", String(b === button)),
            );
          if (verse) loadVerseHistory();
        }),
    );
    $("reload-verse-history").onclick = loadVerseHistory;
    $("verse-history-prev").onclick = () => {
      verseHistoryPage = Math.max(0, verseHistoryPage - 1);
      loadVerseHistory();
    };
    $("verse-history-next").onclick = () => {
      verseHistoryPage++;
      loadVerseHistory();
    };
    $("contact-delete-cancel").onclick = () => {
      if (!contactDeleteBusy) $("contact-delete-dialog").close();
    };
    $("contact-delete-dialog").addEventListener("cancel", (e) => {
      if (contactDeleteBusy) e.preventDefault();
    });
    $("contact-delete-confirm").onclick = async () => {
      if (!requireAdminAction() || contactDeleteBusy || !contactDeleting)
        return;
      contactDeleteBusy = true;
      $("contact-delete-confirm").disabled = true;
      try {
        await adminRPC("card_admin_contact_delete", {
          p_id: contactDeleting.id,
          p_updated_at: contactDeleting.updated_at,
        });
        $("contact-delete-dialog").close();
        contactDeleting = null;
        await loadContacts();
        message("対応済みのお問い合わせを削除しました。");
      } catch (error) {
        if (authorized)
          $("contact-delete-status").textContent = errorText(error);
      } finally {
        contactDeleteBusy = false;
        $("contact-delete-confirm").disabled = false;
      }
    };

    window.CARD_VISIBILITY_ADMIN_HOST = {
      reloadUsers: () => {
        usersRequest++;
        userPage = 1;
        userRows.clear();
        paintUsers();
        return loadUsers();
      },
      client: () => db,
      authorized: () => authorized,
      user: () => session?.user?.id,
      session: () => session,
      generation: () => generation,
      showPage,
      errorText,
      timestamp,
      config,
      getUsage: getUsageSnapshot,
      invalidateUsage,
      invalidateCatalog,
    };
    document.dispatchEvent(new Event("admin-host-ready"));
    async function initializeSession() {
      const { data, error } = await db.auth.getSession();
      if (error) throw error;
      await checkAccess(data?.session || null);
    }
    await Promise.race([
      initializeSession(),
      new Promise((_, reject) => {
        startupTimer = setTimeout(
          () =>
            reject(
              Error(
                "ログイン状態の復元がタイムアウトしました。「ログイン状態をリセット」で再試行してください。",
              ),
            ),
          25000,
        );
      }),
    ]);
    clearTimeout(startupTimer);
    window.ADMIN_STARTUP?.ready(persistSession);
  } catch (error) {
    clearTimeout(startupTimer);
    window.ADMIN_STARTUP?.fail(error?.message || String(error));
    if (!window.ADMIN_STARTUP)
      document.getElementById("admin-auth-message").textContent =
        "起動できませんでした。" + (error?.message || error);
  }
})();
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== admin-shards.js ===== */
try {
/* Shared database context for users, contacts, invitations, QR and usage. */
(() => {
  "use strict";
  let mounted = false;
  function mount() {
    const host = window.CARD_VISIBILITY_ADMIN_HOST;
    const root = document.getElementById("admin-app");
    if (mounted || !host || !root) return;
    mounted = true;
    const box = document.createElement("section");
    box.className = "ops-connection";
    box.hidden = true;
    box.innerHTML =
      '<div class="ops-connection-top"><label>接続先登録者DB<select aria-label="管理する登録者DB" disabled></select></label><span class="ops-connection-status" role="status"></span><button type="button" hidden>再取得</button></div>';

    root.prepend(box);
    const select = box.querySelector("select");
    const status = box.querySelector("[role=status]");
    const retry = box.querySelector("button");
    const syncNotice = document.createElement("p");
    syncNotice.setAttribute("role", "status");
    syncNotice.className = "ops-sync-notice";
    root.prepend(syncNotice);
    syncNotice.hidden = true;
    document.addEventListener("ops-catalog-sync-status", (event) => {
      if (host.authorized()) {
        syncNotice.textContent = event.detail.message;
        syncNotice.hidden = false;
      }
    });
    let registryEpoch = 0;
    async function activate() {
      if (!host.authorized()) return;
      box.hidden = false;
      retry.hidden = true;
      const ticket = ++registryEpoch;
      if (!select.options.length) status.textContent = "接続先を確認中…";
      try {
        const entries = await window.CARD_OPS_ADMIN.registry();
        if (ticket !== registryEpoch || !host.authorized()) return;
        const selected = window.CARD_OPS_ADMIN.database();
        select.replaceChildren(...entries.map(row => new Option(row.label, row.key)));
        if (!selected) {
          const placeholder = new Option("選択してください", "");
          placeholder.disabled = true;
          select.prepend(placeholder);
        }
        select.value = selected;
        select.disabled = window.CARD_OPS_ADMIN.busy();
        status.textContent = selected
          ? "操作対象：" + select.selectedOptions[0].textContent
          : "操作する登録者DBを選択してください。";
        return true;
      } catch (error) {
        if (ticket !== registryEpoch || !host.authorized()) return;
        status.textContent = host.errorText(error);
        retry.hidden = false;
      }
    }
    retry.onclick = async () => {
      const page = location.hash.slice(1);
      if (await activate() && location.hash === "#" + page) host.showPage(page);
    };
    select.onchange = () => {
      try {
        window.CARD_OPS_ADMIN.changeDatabase(select.value);
      } catch (error) {
        status.textContent = host.errorText(error);
      } finally {
        select.value = window.CARD_OPS_ADMIN.database();
      }
    };
    document.addEventListener("ops-admin-busy", (event) => {
      select.disabled = event.detail.busy || select.options.length === 0;
    });
    document.addEventListener("admin-page-changed", activate);
    document.addEventListener("admin-session-reset", () => {
      registryEpoch++;
      box.hidden = true;
      status.textContent = "";
      retry.hidden = true;
      syncNotice.textContent = "";
      syncNotice.hidden = true;
      select.replaceChildren();
      select.disabled = true;
    });

    const users = document.getElementById("admin-users");
    const quota = document.createElement("section");
    quota.className = "shard-panel";
    quota.innerHTML =
      '<div class="shard-heading"><h3>登録者数の上限</h3><p>上部で選択した登録者DBの設定です。通常登録・招待制の設定とは別です。</p></div><div class="shard-stats"></div><div class="shard-occupancy"><div><span>登録者数／設定上限</span><span data-quota-ratio></span></div><progress aria-label="登録者数と設定上限" value="0" max="100"></progress></div><form class="shard-config"><label>登録者数の上限<input name="max_users" type="number" min="1" max="2147483647" required></label><label class="shard-toggle"><input name="enabled" type="checkbox"><span class="shard-switch" aria-hidden="true"></span><span>人数上限を有効にする</span></label><button type="submit">上限を保存</button></form><p class="shard-note">予約で枠が埋まった場合も次のDBへ振り分けます。有効な発行済みIDは上限に達した後も元のDBで登録を完了できます。</p><p role="status"></p>';
    users.querySelector(".section-heading").after(quota);
    const form = quota.querySelector("form");
    const message = quota.querySelector("[role=status]");
    let config = null;
    let loading = false;
    let dirty = false;
    let epoch = 0;
    function locked(value) {
      form.querySelectorAll("input,button").forEach((control) => {
        control.disabled = value;
      });
    }
    locked(true);
    async function load(save = null) {
      if (!host.authorized() || loading || (!save && dirty)) return;
      const current = host.generation();
      const ticket = ++epoch;
      loading = true;
      locked(true);
      message.textContent = save ? "保存中…" : "確認中…";
      try {
        const result = await host
          .client()
          .rpc(
            save
              ? "card_admin_shard_config_save_v1"
              : "card_admin_shard_config_v1",
            save || {},
          );
        if (
          ticket !== epoch ||
          current !== host.generation() ||
          !host.authorized()
        )
          return;
        if (result.error) throw result.error;
        if (
          result.data?.prefix !==
          (window.CARD_OPS_ADMIN.database() === "main"
            ? ""
            : window.CARD_OPS_ADMIN.database())
        ) {
          throw Error("登録者DBが一致しません。");
        }
        config = result.data;
        form.elements.max_users.value = config.max_users;
        form.elements.enabled.checked = config.enforcement_enabled === true;
        const stats = quota.querySelector(".shard-stats");
        stats.replaceChildren();
        for (const [label, value] of [
          ["登録者", config.registered_users],
          ["設定上限", config.max_users],
          ["残り（登録済み基準）", config.remaining],
        ]) {
          const card = document.createElement("div");
          card.className = "shard-stat";
          const title = document.createElement("span"),
            number = document.createElement("strong");
          title.textContent = label;
          number.textContent = Number(value).toLocaleString("ja-JP") + "人";
          card.append(title, number);
          stats.append(card);
        }
        const ratio = Math.min(
          100,
          (config.registered_users / config.max_users) * 100,
        );
        quota.querySelector("progress").value = ratio;
        quota.querySelector("[data-quota-ratio]").textContent =
          ratio.toFixed(1) +
          "% · " +
          (config.enforcement_enabled ? "人数上限 ON" : "人数上限 OFF");
        dirty = false;
        message.textContent = save ? "人数上限を保存しました。" : "";
      } catch (error) {
        if (ticket === epoch) message.textContent = host.errorText(error);
      } finally {
        if (ticket === epoch) {
          loading = false;
          locked(!config);
        }
      }
    }
    form.oninput = () => {
      dirty = true;
    };
    form.onsubmit = (event) => {
      event.preventDefault();
      const max = Number(form.elements.max_users.value);
      if (!config || !Number.isInteger(max) || max < 1 || max > 2147483647)
        return;
      load({
        p_max_users: max,
        p_enabled: form.elements.enabled.checked,
        p_revision: config.revision,
      });
    };
    window.ADMIN_WORKFLOW.protect(
      "users",
      () => dirty,
      () => loading,
      () => {
        dirty = false;
      },
    );
    document.addEventListener("admin-page-changed", (event) => {
      if (event.detail.page === "users") load();
    });
    document.addEventListener("admin-session-reset", () => {
      epoch++;
      config = null;
      dirty = loading = false;
      message.textContent = "";
      quota.querySelector(".shard-stats").textContent = "";
      form.reset();
      quota.querySelector("progress").value = 0;
      quota.querySelector("[data-quota-ratio]").textContent = "";
      locked(true);
    });
    if (host.authorized()) activate();
  }
  document.addEventListener("admin-host-ready", mount);
  if (window.CARD_VISIBILITY_ADMIN_HOST) mount();
})();
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== admin-statistics.js ===== */
try {
window.ADMIN_WORKFLOW.mount((host) => {
  "use strict";
  const root = document.getElementById("admin-statistics");
  root.innerHTML = `
    <div class="section-heading"><div><h1>統計</h1><p>アルバム全体の広がりと、集めた記録をひと目で。</p></div><button type="button" class="primary" data-refresh>更新する</button></div>
    <p class="muted">登録者の数値は元・Aなど全登録者DBの合計です。カード・コーデの種類数は運営DBを1回だけ集計します。</p>
    <p data-status role="status" aria-live="polite"></p>
    <div data-content hidden>
      <div class="stats-hero-grid" data-heroes></div>
      <div class="stats-grid">
        <article class="stats-panel"><h2>集めた記録</h2><p class="stats-help">カード枚数は通常カードとアイカツALLの所持数の合計です。</p><dl class="stats-detail-grid" data-records></dl></article>
        <article class="stats-panel"><h2>最近の登録とログイン</h2><dl class="stats-detail-grid" data-recent></dl><p class="stats-help">登録者数はアカウント数です。同じ方が複数DBに登録した場合も別々に数えます。</p></article>
        <article class="stats-panel stats-wide"><h2>日別の新規登録</h2><p class="stats-help">直近30日・日本時間の日付で集計しています。</p><div class="stats-chart" data-chart></div></article>
        <article class="stats-panel"><h2>作品別のカード</h2><dl class="stats-breakdown" data-families></dl></article>
        <article class="stats-panel"><h2>コーデとパーツ構成</h2><dl class="stats-breakdown" data-coordinates></dl><h3>構成パーツ数ごとのコーデ数</h3><dl class="stats-breakdown" data-part-sizes></dl></article>
        <article class="stats-panel"><h2>レアリティの内訳</h2><p class="stats-help">アイカツALLを除く通常のカードカタログが対象です。</p><dl class="stats-breakdown" data-rarities></dl></article>
        <article class="stats-panel"><h2>画像と登録データ</h2><dl class="stats-detail-grid" data-catalog></dl><p class="stats-help">画像登録率は表面URLの登録状況です。画像の取得成功率ではありません。</p></article>
        <article class="stats-panel stats-wide"><h2>登録者DBごとの記録</h2><div class="stats-table-wrap"><table><thead><tr><th>登録者DB</th><th>アカウント</th><th>カード枚数</th><th>パーツ枚数</th><th>フルコーデ登録数</th><th>30日以内のログイン</th></tr></thead><tbody data-databases></tbody></table></div></article>
      </div>
      <p class="stats-footnote" data-timestamp></p>
      <p class="stats-footnote">フルコーデ登録数は一式で記録された所持数です。パーツをそろえた分は加算していません。DBごとの取得時刻には差があります。</p>
    </div>`;
  const $ = selector => root.querySelector(selector);
  const fields = ["registered_accounts", "new_7d", "new_30d", "login_30d", "owned_card_copies",
    "owned_part_copies", "owned_coordinate_copies", "favorites", "qr_records", "trade_offers", "trade_wants"];
  const format = new Intl.NumberFormat("ja-JP");
  const labels = {
    aikatsu: "アイカツ！アンコール", onegai: "おねがいアイプリ", himitsu: "ひみつのアイプリ", other: "その他",
    "all-cardlist": "アイカツ！", "all-stars": "アイカツスターズ！", "all-friends": "アイカツフレンズ！",
    "all-onparade": "アイカツオンパレード！", "all-planet": "アイカツプラネット！", "all-academy": "アイカツアカデミー！",
    primagi: "ワッチャプリマジ！",
  };
  let busy = false, epoch = 0, cache = null, cachedAt = 0;
  const number = value => value === null || value === undefined || value === ""
    ? null : Number.isFinite(Number(value)) && Number(value) >= 0 ? Number(value) : null;
  const count = value => number(value) === null ? "—" : format.format(Number(value));
  function item(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function details(target, rows) {
    target.replaceChildren();
    for (const [label, value] of rows) {
      const box = item("div");
      box.append(item("dt", null, label), item("dd", null, value));
      target.append(box);
    }
  }
  function chart(data, complete) {
    const target = $("[data-chart]");
    target.replaceChildren();
    if (!complete) { target.append(item("p", "muted", "全DBの取得が完了すると表示します。")); return; }
    const totals = new Map();
    for (const db of data.databases) {
      for (const row of db.data.daily_registrations || []) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(row.day) && number(row.n) !== null) {
          totals.set(row.day, (totals.get(row.day) || 0) + Number(row.n));
        }
      }
    }
    const end = new Date(Date.parse(data.checked_at) + 9 * 3600000).toISOString().slice(0, 10);
    const days = Array.from({ length: 30 }, (_, i) => {
      const day = new Date(Date.parse(end + "T00:00:00Z") - (29 - i) * 86400000).toISOString().slice(0, 10);
      return { day, n: totals.get(day) || 0 };
    });
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 720 180");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "直近30日の日別登録数。最大は" + count(Math.max(...days.map(d => d.n))) + "件");
    const max = Math.max(1, ...days.map(d => d.n));
    days.forEach((day, i) => {
      const rect = document.createElementNS(ns, "rect");
      const height = Math.max(2, day.n / max * 132);
      rect.setAttribute("x", String(12 + i * 23.3)); rect.setAttribute("y", String(145 - height));
      rect.setAttribute("width", "15"); rect.setAttribute("height", String(height)); rect.setAttribute("rx", "4");
      rect.setAttribute("class", day.n ? "stats-bar" : "stats-bar-empty");
      const title = document.createElementNS(ns, "title"); title.textContent = day.day + "：" + count(day.n) + "件";
      rect.append(title); svg.append(rect);
      if ([0, 14, 29].includes(i)) {
        const text = document.createElementNS(ns, "text");
        text.setAttribute("x", String(12 + i * 23.3)); text.setAttribute("y", "171");
        text.setAttribute("text-anchor", i === 29 ? "end" : "start"); text.textContent = day.day.slice(5).replace("-", "/");
        svg.append(text);
      }
    });
    target.append(svg);
  }
  function render(data) {
    const catalog = data.catalog;
    if (!catalog || !Array.isArray(data.databases) || ["card_kinds", "coordinate_kinds", "part_kinds"].some(k => number(catalog[k]) === null)) {
      throw Error("統計の形式を確認できません。");
    }
    const complete = data.complete === true && data.databases.length > 0 && data.databases.every(db => db.connected
      && db.data && fields.every(k => number(db.data[k]) !== null));
    const total = Object.fromEntries(fields.map(k => [k, complete ? data.databases.reduce((n, db) => n + Number(db.data[k]), 0) : null]));
    const heroes = $("[data-heroes]"); heroes.replaceChildren();
    for (const [name, value, unit, note] of [
      ["登録アカウント", total.registered_accounts, "件", "全登録者DBの合計"],
      ["カードの種類", catalog.card_kinds, "種類", "アイカツALLを含む"],
      ["コーデの種類", catalog.coordinate_kinds, "コーデ", "バース・プリマジ"],
      ["記録されたカード", total.owned_card_copies, "枚", "所持数の合計"],
    ]) {
      const tile = item("article", "stats-hero");
      const valueNode = item("strong", null, count(value)); valueNode.append(item("small", null, unit));
      tile.append(item("h2", null, name), valueNode, item("p", null, note)); heroes.append(tile);
    }
    const average = complete && total.registered_accounts > 0
      ? (total.owned_card_copies / total.registered_accounts).toLocaleString("ja-JP", { maximumFractionDigits: 1 }) + "枚" : "—";
    details($("[data-records]"), [
      ["パーツの所持数", count(total.owned_part_copies) + "枚"], ["フルコーデ登録数", count(total.owned_coordinate_copies)],
      ["お気に入り", count(total.favorites) + "件"], ["QR・セーブ等の登録", count(total.qr_records) + "件"],
      ["譲る登録", count(total.trade_offers) + "件"], ["求める登録", count(total.trade_wants) + "件"],
      ["1アカウントあたりのカード記録", average],
    ]);
    details($("[data-recent]"), [["直近7日の新規登録", count(total.new_7d) + "件"],
      ["直近30日の新規登録", count(total.new_30d) + "件"], ["30日以内にログイン", count(total.login_30d) + "件"]]);
    details($("[data-families]"), (catalog.families || []).map(r => [labels[r.name] || r.name, count(r.n) + "種類"]));
    details($("[data-coordinates]"), (catalog.coordinate_families || []).map(r => [labels[r.name] || r.name, count(r.n) + "コーデ"]));
    details($("[data-part-sizes]"), (catalog.coordinate_part_sizes || []).map(r => [count(r.parts) + "パーツ構成", count(r.n) + "コーデ"]));
    details($("[data-rarities]"), (catalog.rarities || []).map(r => [r.name, count(r.n) + "種類"]));
    const coverage = catalog.regular_card_kinds > 0
      ? (catalog.cards_with_front / catalog.regular_card_kinds * 100).toFixed(1) + "%" : "—";
    details($("[data-catalog]"), [["登録パーツ", count(catalog.part_kinds) + "種類"],
      ["通常カードの表面画像登録率", coverage], ["アイカツALL", count(catalog.all_card_kinds) + "種類"]]);
    const tbody = $("[data-databases]"); tbody.replaceChildren();
    for (const db of data.databases) {
      const row = item("tr"); row.append(item("th", null, db.label));
      if (!db.connected || !db.data) { const cell = item("td", "stats-unavailable", "取得できませんでした"); cell.colSpan = 5; row.append(cell); }
      else for (const key of ["registered_accounts", "owned_card_copies", "owned_part_copies", "owned_coordinate_copies", "login_30d"]) row.append(item("td", null, count(db.data[key])));
      tbody.append(row);
    }
    chart(data, complete);
    $("[data-timestamp]").textContent = "取得日時：" + new Intl.DateTimeFormat("ja-JP", {
      timeZone: "Asia/Tokyo", dateStyle: "medium", timeStyle: "short",
    }).format(new Date(data.checked_at));
    $("[data-content]").hidden = false;
    $("[data-status]").textContent = complete ? "" : "一部DBの取得が完了していないため、全体合計は表示していません。更新して再確認してください。";
  }
  async function load(force = false) {
    if (!host.authorized() || busy) return;
    if (!force && cache && Date.now() - cachedAt < 60000) { render(cache); return; }
    const ticket = ++epoch, generation = host.generation();
    busy = true; $("[data-refresh]").disabled = true; $("[data-status]").textContent = "全体の記録を集計しています…";
    try {
      const data = await window.CARD_OPS_ADMIN.statistics();
      if (ticket !== epoch || generation !== host.generation() || !host.authorized()) return;
      render(data); cache = data; cachedAt = Date.now();
    } catch (error) {
      if (ticket === epoch && host.authorized()) $("[data-status]").textContent = "統計を取得できませんでした。" + host.errorText(error);
    } finally {
      if (ticket === epoch) { busy = false; $("[data-refresh]").disabled = false; }
    }
  }
  $("[data-refresh]").onclick = () => load(true);
  document.addEventListener("admin-page-changed", event => { if (event.detail.page === "statistics") load(); });
  document.addEventListener("admin-session-reset", () => {
    ++epoch; cache = null; busy = false; cachedAt = 0;
    $("[data-content]").hidden = true; $("[data-status]").textContent = "";
    $("[data-refresh]").disabled = true;
  });
});
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== admin-errors.js ===== */
try {
window.ADMIN_WORKFLOW.mount((host) => {
  "use strict";
  const pageSize = 50;
  const exportLimit = 1000;
  function assess(row) {
    const telemetry = row.telemetry || {};
    const status = Number(row.http_status) || 0;
    const code = String(row.upstream_code || "");
    const exception = row.exception_name;
    const result = (origin, severity, cause) => ({ origin, severity, cause });
    if (["superseded", "cancelled"].includes(telemetry.abort_reason))
      return result("操作に伴う通信中断", "対象外", "画面遷移やキャンセルで終了した通信です。");
    if (telemetry.save_outcome === "unconfirmed" ||
        (!status && telemetry.operation_kind === "write"))
      return result("保存結果の照合が必要", "要確認", "操作IDと現在の所持数を照合してください。");
    if (telemetry.retry_outcome === "recovered")
      return result("自動再試行で回復", "低", "読み取りの再試行で回復しました。最初の失敗原因を確定するものではありません。");
    if (!status && telemetry.online === false)
      return result("端末がオフラインと報告", "低", "通信時にブラウザがオフライン状態を報告しました。サーバー処理の成否は別途確認してください。");
    if (!status && telemetry.abort_reason === "superseded")
      return result("操作に伴う通信中断", "低", "検索条件の変更などにより古い通信を中断しました。");
    if (!status && telemetry.operation_kind === "write")
      return result("保存結果を確認できない", "要確認", "応答未確認でもサーバー側で保存済みの可能性があります。現在値を照合し、加算APIを安易に再送しないでください。");
    if (status === 429 || /^over_.+_rate_limit$/.test(code))
      return result("サーバー側の応答", "中", "リクエスト制限に達しました。負荷や利用頻度を確認してください。");
    if (code === "57014" || exception === "TimeoutError")
      return result("待機時間超過・DB中断", "中", "タイムアウトを検出しました。同時刻のDBログと再試行結果を確認してください。");
    if (status >= 500 || /^(PGRST00[012]|53[0-9A-Z]{3}|57P0[123]|08[0-9A-Z]{3})$/.test(code))
      return result("サーバー・DB側の応答", "中", "サービスまたはデータベースの障害の可能性があります。複数利用者での発生と稼働状況を確認してください。");
    if (code === "57014")
      return result("DB側で中断", "中", "SQL処理が中断されました。実行時間やキャンセルの理由をDBログで確認してください。");
    if (status === 401 || status === 403 || code === "42501" || /^PGRST30[123]$/.test(code))
      return result("認証・権限", "中", "セッション切れや権限設定が候補です。本人確認の状態とDBの権限を照合してください。");
    if (/^(PGRST20[024]|42P01|42703)$/.test(code))
      return result("サーバー側の設定の可能性が高い", "高", "API・テーブル・列の定義と公開設定を確認してください。");
    if (row.stage === "camera" && ["NotAllowedError", "NotFoundError", "SecurityError"].includes(exception))
      return result("利用端末・ブラウザ側の可能性が高い", "低", "カメラの有無、ブラウザの権限、接続方法を確認してください。");
    if (row.stage === "storage" && ["QuotaExceededError", "SecurityError"].includes(exception))
      return result("利用端末・ブラウザ側の可能性が高い", "中", "端末の空き容量、ブラウザの保存権限や設定を確認してください。");
    if (exception === "TimeoutError")
      return result("通信経路・サーバー応答の確認が必要", "中", "端末側の待機期限を超えました。同じ時間帯の通信状況やサーバーの応答時間を確認してください。");
    if (exception === "AbortError")
      return result("リクエストの中断", "低", "リクエストが中断されました。画面遷移、操作の取り消し、旧版の待機期限などが候補です。");
    if (!status && exception === "TypeError" && ["request", "response"].includes(row.stage))
      return result("通信経路の確認が必要", "要確認", "ブラウザで通信エラーが起きた可能性があります。端末の接続、ブラウザの制限、配信先を確認してください。");
    if (!status && ["request", "response", "resource"].includes(row.stage))
      return result("判定保留", "要確認", "HTTP応答を確認できません。端末の接続、配信経路、サーバーの状態が候補です。");
    if (status >= 400)
      return result("要求・データ・API設定", "中", "入力値、対象データ、API定義の組み合わせを確認してください。");
    return result("判定保留", "要確認", "この記録だけでは原因と影響範囲を判断できません。操作名と同時刻の記録を照合してください。");
  }
  const root = document.getElementById("admin-errors");
  root.innerHTML = `<div class="section-heading"><div><h1>エラー記録</h1><p class="muted">全登録者DBの記録を運営DBで管理します。保存期限は最大7日です。</p></div><div class="error-actions"><button type="button" data-refresh>更新</button><button type="button" data-export>最新1000件をJSONで保存</button><button type="button" data-aggregate>最新1000件を集計</button></div></div>
 <form class="error-search"><label>エラーコード・確認コード・アルバムID<input name="query" maxlength="100" placeholder="E-… またはアルバムID" autocomplete="off"></label><label>登録者DB<select name="database"><option value="all">すべて</option><option value="operations">運営管理</option></select></label><button type="submit" class="primary">検索</button></form>
 <p role="status" data-status></p><p class="muted">ブラウザからの報告は、原因を確定した記録ではありません。認証ログなどと照合してください。判定と深刻度は記録からの目安です。JSONは全登録者DBが対象で、本人確認済みのアルバムIDを含む場合があります。</p>
 <details data-aggregate-results hidden><summary>最新1000件の集計</summary><div data-aggregate-content></div></details>
 <div data-records></div><div class="pagination"><button type="button" data-prev>前へ</button><span data-page></span><button type="button" data-next>次へ</button></div>
 <details class="error-dictionary"><summary>エラー分類と対処方法の一覧（管理者専用）</summary><div data-dictionary></div></details>`;
  const $ = (s) => root.querySelector(s),
    form = $("form");
  let offset = 0,
    epoch = 0,
    busy = false,
    query = "",
    database = "all",
    dictionaryKey = null;
  const text = (tag, value) => {
    const el = document.createElement(tag);
    el.textContent = value == null ? "—" : String(value);
    return el;
  };
  function line(list, label, value) {
    list.append(text("dt", label), text("dd", value));
  }
  const status = $("[data-status]");
  const records = $("[data-records]");
  const dictionary = $("[data-dictionary]");
  function setBusy(value) {
    busy = value;
    root.querySelectorAll("button,input,select")
      .forEach((control) => (control.disabled = value || control.dataset.disabled === "true"));
  }
  async function readPage(client, query, database, offset) {
    const { data, error } = await client.rpc("card_admin_error_records_v180", {
      p_query: query,
      p_database: database,
      p_offset: offset,
    });
    if (error) throw error;
    if (!Array.isArray(data?.records)) throw Error("応答形式を確認できません。");
    return data;
  }
  function renderAggregate(rows) {
    const panel = $("[data-aggregate-content]");
    panel.replaceChildren();
    const users = new Set(rows.map(row => row.user_id).filter(Boolean));
    const recovered = rows.filter(row => row.telemetry?.retry_outcome === "recovered").length;
    const retried = rows.filter(row => ["recovered", "failed"].includes(row.telemetry?.retry_outcome)).length;
    const unconfirmed = rows.filter(row => row.telemetry?.save_outcome === "unconfirmed" ||
      (!row.http_status && row.telemetry?.operation_kind === "write" &&
       row.telemetry?.save_outcome !== "saved")).length;
    panel.append(text("p", "対象 " + rows.length + "件 ／ 確認可能な影響利用者 " + users.size +
      "人 ／ 再試行回復率 " + (retried ? (100 * recovered / retried).toFixed(1) + "%" : "未記録") +
      " ／ 保存結果未確認 " + unconfirmed + "件"));
    for (const [label, select] of [
      ["ビルド", row => row.app_version],
      ["接続先DB", row => row.target_database],
      ["操作", row => row.operation],
      ["深刻度", row => assess(row).severity],
      ["5分単位（記録件数・確認可能な利用者数）", row => {
        const time = Date.parse(row.created_at);
        return Number.isFinite(time) ? host.timestamp(new Date(Math.floor(time / 300000) * 300000).toISOString()) : "未記録";
      }],
    ]) {
      const groups = new Map();
      for (const row of rows) {
        const key = select(row) || "未記録";
        if (!groups.has(key)) groups.set(key, { count: 0, users: new Set() });
        const item = groups.get(key);
        item.count++;
        if (row.user_id) item.users.add(row.user_id);
      }
      const details = document.createElement("details");
      details.append(text("summary", label));
      const list = document.createElement("dl");
      for (const [key, item] of [...groups].sort((a,b) => b[1].count - a[1].count))
        line(list, key, item.count + "件 ／ " + item.users.size + "人");
      details.append(list);
      panel.append(details);
    }
    const container = $("[data-aggregate-results]");
    container.hidden = false;
    container.open = true;
  }
  async function exportRecords(download = true) {
    if (!host.authorized() || busy) return;
    const ticket = ++epoch;
    const checkpoint = window.ADMIN_WORKFLOW.checkpoint(host);
    const current = () => ticket === epoch && checkpoint();
    const client = host.client();
    const rows = new Map();
    const started = new Date();
    setBusy(true);
    try {
      for (let at = 0; at < exportLimit; at += pageSize) {
        if (!current()) return;
        status.textContent = `JSONを準備中… ${rows.size}件取得済み`;
        const data = await readPage(client, "", "all", at);
        if (!current()) return;
        for (const row of data.records) {
          if (!row.receipt) throw Error("確認コードのない記録が含まれています。");
          if (!rows.has(row.receipt))
            rows.set(row.receipt, { ...row, assessment: assess(row) });
        }
        if (data.records.length < pageSize || at + pageSize >= Number(data.total)) break;
      }
      const sorted = [...rows.values()]
        .sort((a, b) => (Date.parse(b.created_at) || 0) - (Date.parse(a.created_at) || 0))
        .slice(0, exportLimit);
      renderAggregate(sorted);
      if (!download) {
        status.textContent = sorted.length + "件を集計しました。";
        return;
      }
      const payload = {
        schema_version: 2,
        scope: "all",
        export_started_at: started.toISOString(),
        exported_at: new Date().toISOString(),
        limit: exportLimit,
        count: sorted.length,
        records: sorted,
      };
      const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "card-album-errors-" + started.toISOString().replace(/[:.]/g, "-") + ".json";
      document.body.append(link);
      try {
        link.click();
      } finally {
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
      status.textContent = `${sorted.length}件のJSONダウンロードを開始しました。`;
    } catch (error) {
      if (current()) status.textContent = host.errorText(error);
    } finally {
      if (current()) setBusy(false);
    }
  }
  async function load() {
    if (!host.authorized() || busy) return;
    setBusy(true);
    const ticket = ++epoch,
      current = window.ADMIN_WORKFLOW.checkpoint(host);
    status.textContent = "エラー記録を取得中…";
    try {
      const data = await readPage(host.client(), query, database, offset);
      if (!current() || ticket !== epoch) return;
      if (!Array.isArray(data.dictionary)) throw Error("応答形式を確認できません。");
      const fragment = document.createDocumentFragment();
      for (const row of data.records) {
        const details = document.createElement("details");
        details.className = "error-record";
        const summary = document.createElement("summary");
        const assessment = assess(row);
        const badge = text("span", "深刻度 " + assessment.severity);
        badge.className = "error-severity";
        badge.dataset.severity = assessment.severity;
        summary.append(
          text("strong", row.title),
          badge,
          text("span", assessment.origin),
          text(
            "span",
            row.album_id ||
              (row.identity_status === "unverified"
                ? "本人確認未完了"
                : "ログイン前・IDなし"),
          ),
          text("time", host.timestamp(row.created_at)),
        );
        const list = document.createElement("dl");
        for (const [label, value] of [
          ["確認コード", row.receipt],
          ["分類コード", row.cause_code],
          ["内容", row.detail],
          ["対処", row.remedy],
          ["原因の推定", assessment.cause],
          ["発生箇所の目安", assessment.origin],
          ["深刻度の目安", assessment.severity],
          ["本人の登録先DB", row.identity_database],
          ["失敗した接続先", row.target_database],
          ["アルバムID", row.album_id],
          ["本人確認", row.identity_status],
          ["操作", row.operation],
          ["処理段階", row.stage],
          ["HTTP状態", row.http_status || "HTTP応答なし・未記録"],
          ["元のコード", row.upstream_code],
          ["例外の種類", row.exception_name],
          ["アプリ版・ビルド", row.app_version],
          ["記録期限", host.timestamp(row.expires_at)],
          ["操作の種類", ({read:"取得",write:"保存・変更",unknown:"未判定"})[row.telemetry?.operation_kind] || "未記録"],
          ["通信経過時間", row.telemetry?.duration_ms == null ? "未記録" : `${row.telemetry.duration_ms} ms`],
          ["設定タイムアウト", row.telemetry?.timeout_ms ? `${row.telemetry.timeout_ms} ms` : "未記録"],
          ["通信中断の理由", ({none:"中断検出なし",timeout:"時間超過",superseded:"操作に伴う中断",cancelled:"キャンセル"})[row.telemetry?.abort_reason] || "未記録"],
          ["端末の接続報告", row.telemetry?.online == null ? "未記録" : row.telemetry.online ? "オンライン" : "オフライン"],
          ["同種の発生回数", row.telemetry?.occurrences || 1],
          ["読み取り再試行回数", row.telemetry?.retry_count ?? "未記録"],
          ["読み取り再試行結果", ({not_retried:"再試行なし",recovered:"回復",failed:"回復せず"})[row.telemetry?.retry_outcome] || "未記録"],
          ["保存操作ID", row.telemetry?.operation_id || "未記録"],
          ["保存結果", ({saved:"保存済み",not_saved:"未保存",unconfirmed:"未確認",not_applicable:"対象外"})[row.telemetry?.save_outcome] || "未記録"],
          ["初回発生", row.telemetry?.first_seen ? host.timestamp(row.telemetry.first_seen) : host.timestamp(row.created_at)],
          ["最終発生", row.telemetry?.last_seen ? host.timestamp(row.telemetry.last_seen) : "未記録"],
          ["通信識別子", row.telemetry?.client_request_id || "未記録"],
          ["サーバー応答識別子", row.telemetry?.server_request_id || "未取得（応答・公開ヘッダーを確認）"],
          ["検証アカウント", row.telemetry?.test_account === true ? "検証用（サーバーで本人確認済み）" : "指定なし・未確認"],
        ])
          line(list, label, value);
        const copy = document.createElement("button");
        copy.type = "button";
        copy.textContent = "確認コードをコピー";
        copy.onclick = () =>
          navigator.clipboard.writeText(row.receipt).catch(() => {
            $("[data-status]").textContent =
              "コピーできませんでした。コードを選択してコピーしてください。";
          });
        details.append(summary, list, copy);
        fragment.append(details);
      }
      records.replaceChildren(fragment);
      const nextDictionaryKey = JSON.stringify(data.dictionary);
      if (dictionaryKey !== nextDictionaryKey) {
        const entries = document.createDocumentFragment();
        for (const item of data.dictionary) {
          const d = document.createElement("details");
          d.append(text("summary", item.code + " · " + item.title),
            text("p", item.detail), text("p", "対処：" + item.remedy));
          entries.append(d);
        }
        dictionary.replaceChildren(entries);
        dictionaryKey = nextDictionaryKey;
      }
      $("[data-page]").textContent =
        `${Math.floor(offset / pageSize) + 1}ページ ／ ${data.total}件`;
      $("[data-status]").textContent = data.records.length
        ? ""
        : "該当する記録はありません。";
      $("[data-prev]").dataset.disabled = offset === 0 ? "true" : "false";
      $("[data-next]").dataset.disabled =
        offset + pageSize >= data.total ? "true" : "false";
    } catch (e) {
      if (current()) $("[data-status]").textContent = host.errorText(e);
    } finally {
      if (current() && ticket === epoch) {
        setBusy(false);
      }
    }
  }
  form.onsubmit = (e) => {
    e.preventDefault();
    query = form.elements.query.value.trim();
    database = form.elements.database.value;
    offset = 0;
    load();
  };
  $("[data-export]").onclick = () => exportRecords();
  $("[data-aggregate]").onclick = () => exportRecords(false);
  $("[data-refresh]").onclick = () => load();
  $("[data-prev]").onclick = () => {
    offset = Math.max(0, offset - pageSize);
    load();
  };
  $("[data-next]").onclick = () => {
    offset += pageSize;
    load();
  };
  document.addEventListener("admin-page-changed", async (e) => {
    if (e.detail.page !== "errors") return;
    try {
      const entries = await window.CARD_OPS_ADMIN.registry();
      if (!host.authorized()) return;
      const select = form.elements.database;
      for (const row of entries)
        if (![...select.options].some((o) => o.value === row.key)) {
          const option = text("option", row.label);
          option.value = row.key;
          select.append(option);
        }
    } catch {}
    load();
  });
  document.addEventListener("admin-session-reset", () => {
    epoch++;
    $("[data-prev]").dataset.disabled = "true";
    $("[data-next]").dataset.disabled = "true";
    setBusy(false);
    dictionaryKey = null;
    offset = 0;
    query = "";
    database = "all";
    form.reset();
    $("[data-aggregate-content]").replaceChildren();
    $("[data-aggregate-results]").hidden = true;
    $("[data-records]").replaceChildren();
    $("[data-dictionary]").replaceChildren();
    $("[data-status]").textContent = "";
    $("[data-page]").textContent = "";
  });
});
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== admin-operations.js ===== */
try {
/* Operations settings: explicit scope, per-database revisions and honest partial results. */
window.ADMIN_WORKFLOW.mount((host) => {
  "use strict";
  const W = window.ADMIN_WORKFLOW,
    $ = (id) => document.getElementById(id),
    db = host.client();
  const root = $("admin-operations"),
    api = window.CARD_OPS_ADMIN;
  const forms = [
    "maintenance-controls",
    "registration-controls",
    "registration-capacity-controls",
    "guest-browse-controls",
    "cleanup-controls",
    "qr-global-controls",
  ];
  const dirty = new Set();
  let request = 0,
    revision = 0,
    loading = false,
    saving = false,
    ready = false;
  let configuredRegistrationMode = null,
    maintenance = null,
    capacityRevision = null,
    guestBrowseRevision = null;
  let snapshots = [],
    entries = [],
    scope = "all";
  function enableSettings(enabled) {
    for (const id of forms)
      $(id)
        .querySelectorAll("button,input,select,textarea")
        .forEach((c) => (c.disabled = !enabled));
    $("operations-target").disabled = !enabled;
    if (enabled)
      $("qr-global-limit").disabled = $("qr-global-unlimited").checked;
    $("reload-operations").disabled = loading || saving;
  }
  enableSettings(false);
  W.protect(
    "operations",
    () => dirty.size > 0,
    () => saving || loading,
    () => dirty.clear(),
  );
  forms.forEach((id) => $(id).addEventListener("input", () => dirty.add(id)));
  const state = (id, text, paused) => {
    $(id).textContent = text;
    $(id).classList.toggle("paused", paused);
  };
  function maintenanceStatus(s) {
    maintenance = s;
    $("maintenance-enabled").checked = s.maintenance === true;
    $("maintenance-admin-message").value =
      s.message ||
      "ただ今システムのメンテナンスをしていますので、アルバムを開けません。";
    $("maintenance-ends-at").value = W.localDate(s.ends_at);
    $("maintenance-stop").hidden = !snapshots.some(
      (row) => row.data.settings.maintenance_enabled,
    );
    state(
      "maintenance-state",
      s.maintenance ? "メンテナンス中" : "通常運用中",
      s.maintenance,
    );
  }
  function registrationStatus(s) {
    const mode = configuredRegistrationMode || s.mode;
    const label =
      { open: "通常登録", invitation: "招待のみ", closed: "登録停止" }[mode] ||
      "確認が必要です";
    state(
      "registration-state",
      label +
        (s.reservation_limited
          ? " · 発行済みIDの登録待ち"
          : s.shard_full
            ? " · 人数上限に到達"
            : s.capacity_limited
              ? " · ID発行制限中"
              : ""),
      mode !== "open" || !s.allowed,
    );
  }
  function renderCapacity(s) {
    capacityRevision = s.revision;
    $("registration-capacity-enabled").checked = s.enabled;
    $("registration-capacity-minutes").value = s.window_minutes;
    $("registration-capacity-maximum").value = s.max_registrations;
    $("registration-capacity-state").textContent =
      `${s.window_minutes}分あたり${s.max_registrations}件 · ${s.enabled ? "ON" : "OFF"}`;
  }
  function renderGuestBrowse(s) {
    if (typeof s?.enabled !== "boolean" || !Number.isSafeInteger(s.revision))
      throw Error("閲覧設定を確認できません。");
    guestBrowseRevision = s.revision;
    $("guest-browse-enabled").checked = s.enabled;
    state(
      "guest-browse-state",
      s.enabled ? "ログインせずに利用できます" : "閲覧を停止中",
      !s.enabled,
    );
  }
  function validSnapshot(r) {
    return (
      r?.success === true &&
      r.data?.settings &&
      typeof r.data.settings.maintenance_enabled === "boolean" &&
      ["open", "invitation", "closed"].includes(r.data.status?.mode) &&
      typeof r.data.capacity?.enabled === "boolean" &&
      Number.isSafeInteger(r.data.capacity.revision) &&
      typeof r.data.cleanup?.enabled === "boolean" &&
      Number.isSafeInteger(r.data.cleanup.revision) &&
      Number.isSafeInteger(r.data.cleanup.inactive_days) &&
      (r.data.qr?.global_limit === null ||
        Number.isSafeInteger(r.data.qr?.global_limit))
    );
  }
  function renderSnapshots() {
    const first = snapshots[0].data,
      s = first.settings;
    configuredRegistrationMode = s.registration_enabled
      ? "open"
      : s.invitation_registration_enabled
        ? "invitation"
        : "closed";
    $("registration-mode").value = configuredRegistrationMode;
    $("registration-message").value =
      s.pause_message || "現在、新規登録を停止しています。";
    $("registration-db-limit").value = s.database_limit_bytes
      ? Number(s.database_limit_bytes) / 1000000
      : "";
    maintenanceStatus({
      maintenance: s.maintenance_enabled,
      message: s.maintenance_message,
      ends_at: s.maintenance_ends_at,
    });
    registrationStatus(first.status);
    renderCapacity(first.capacity);
    $("cleanup-enabled").checked = first.cleanup.enabled;
    $("cleanup-days").value = first.cleanup.inactive_days;
    state(
      "cleanup-state",
      `${first.cleanup.enabled ? "ON" : "OFF"} · 最終利用から${first.cleanup.inactive_days}日`,
      first.cleanup.enabled,
    );
    const qr = first.qr.global_limit;
    $("qr-global-unlimited").checked = qr === null;
    $("qr-global-limit").value = qr ?? 100;
    $("qr-global-limit").disabled = qr === null;
    state(
      "qr-global-state",
      qr === null ? "上限なし" : `1人あたり${qr}件`,
      false,
    );
    const container = $("operations-overview");
    container.replaceChildren();
    const table = document.createElement("table"),
      head = table.createTHead().insertRow();
    for (const title of [
      "登録者DB",
      "運用",
      "新規登録",
      "ID発行制限",
      "自動削除",
      "QR上限",
    ]) {
      const th = document.createElement("th");
      th.textContent = title;
      th.scope = "col";
      head.append(th);
    }
    const body = table.createTBody();
    for (const row of snapshots) {
      const d = row.data,
        c = d.settings,
        tr = body.insertRow();
      for (const value of [
        row.label,
        c.maintenance_enabled ? "メンテナンス" : "通常運用",
        c.registration_enabled
          ? "通常"
          : c.invitation_registration_enabled
            ? "招待のみ"
            : "停止",
        d.capacity.enabled
          ? `${d.capacity.window_minutes}分／${d.capacity.max_registrations}件`
          : "OFF",
        d.cleanup.enabled ? `${d.cleanup.inactive_days}日` : "OFF",
        d.qr.global_limit === null ? "上限なし" : `${d.qr.global_limit}件`,
      ])
        tr.insertCell().textContent = value;
    }
    container.append(table);
    // A mixed form is never silently prefilled from one database.
    const groups = [
      [
        "maintenance-controls",
        (r) => [
          r.data.settings.maintenance_enabled,
          r.data.settings.maintenance_message || "",
          r.data.settings.maintenance_ends_at || null,
        ],
      ],
      [
        "registration-controls",
        (r) => [
          r.data.settings.registration_enabled,
          r.data.settings.invitation_registration_enabled,
          r.data.settings.pause_message,
          r.data.settings.database_limit_bytes,
        ],
      ],
      [
        "registration-capacity-controls",
        (r) => [
          r.data.capacity.enabled,
          r.data.capacity.window_minutes,
          r.data.capacity.max_registrations,
        ],
      ],
      [
        "cleanup-controls",
        (r) => [r.data.cleanup.enabled, r.data.cleanup.inactive_days],
      ],
      ["qr-global-controls", (r) => [r.data.qr.global_limit]],
    ];
    for (const [id, values] of groups) {
      const form = $(id);
      form.querySelector(".mixed-settings")?.remove();
      const mixed =
        new Set(snapshots.map((r) => JSON.stringify(values(r)))).size > 1;
      if (mixed) {
        const note = document.createElement("p");
        note.className = "mixed-settings";
        note.textContent =
          "DBごとに設定が異なります。表示値は「" +
          snapshots[0].label +
          "」の設定です。保存すると、このフォームの内容で選択範囲を統一します。";
        form.prepend(note);
        const stateId = {
          "maintenance-controls": "maintenance-state",
          "registration-controls": "registration-state",
          "registration-capacity-controls": "registration-capacity-state",
          "cleanup-controls": "cleanup-state",
          "qr-global-controls": "qr-global-state",
        }[id];
        if (stateId) state(stateId, "DBごとに設定が異なります", false);
      }
    }
  }
  async function load(force = false) {
    if (!host.authorized() || loading || saving) return;
    if (
      dirty.size &&
      (!force || !confirm("未保存の変更を破棄して設定を更新しますか？"))
    )
      return;
    const current = W.checkpoint(host),
      ticket = ++request;
    loading = true;
    ready = false;
    enableSettings(false);
    $("operations-status").textContent = "選択範囲の設定を確認中…";
    try {
      entries = await api.registry();
      const selector = $("operations-target");
      selector.replaceChildren();
      for (const row of [
        { key: "all", label: "すべての登録者DB" },
        ...entries,
      ]) {
        const option = document.createElement("option");
        option.value = row.key;
        option.textContent = row.label;
        selector.append(option);
      }
      selector.value = scope;
      const invite = $("invitation-database");
      invite.replaceChildren(
        ...entries.map((row) => {
          const o = document.createElement("option");
          o.value = row.key;
          o.textContent = row.label;
          return o;
        }),
      );
      invite.value = api.database();
      invite.disabled = false;
      const [result, guest] = await Promise.all([
        api.settings(scope, "load"),
        db.rpc("card_guest_browse_status"),
      ]);
      if (!current() || ticket !== request) return;
      if (
        result.complete !== true ||
        !Array.isArray(result.results) ||
        !result.results.length ||
        !result.results.every(validSnapshot)
      ) {
        const failures = (result.results || [])
          .filter((r) => !validSnapshot(r))
          .map((r) => r.label + "：" + (r.message || "設定を確認できません"));
        throw Error(
          failures.join(" ／ ") ||
            "設定を確認できません。元・Aの設定SQLを確認してください。",
        );
      }
      if (guest.error) throw guest.error;
      snapshots = result.results;
      renderSnapshots();
      renderGuestBrowse(guest.data);
      dirty.clear();
      ready = true;
      $("operations-status").textContent =
        `適用先：${scope === "all" ? "全登録者DB（" + snapshots.length + "件）" : snapshots[0].label}。各フォームの保存ボタンで反映します。`;
    } catch (error) {
      if (current() && ticket === request)
        $("operations-status").textContent = host.errorText(error);
    } finally {
      if (current() && ticket === request) {
        loading = false;
        enableSettings(ready);
        $("operations-target").disabled = false;
      }
    }
  }
  $("operations-target").onchange = () => {
    const next = $("operations-target").value;
    if (
      dirty.size &&
      !confirm("未保存の変更を破棄して適用先を変更しますか？")
    ) {
      $("operations-target").value = scope;
      return;
    }
    dirty.clear();
    scope = next;
    load();
  };
  $("invitation-database").onchange = () => {
    try {
      api.changeDatabase($("invitation-database").value);
    } catch (e) {
      $("invitation-message").textContent = host.errorText(e);
    }
    $("invitation-database").value = api.database();
  };
  $("reload-operations").onclick = () => load(true);
  async function save(formId, messageId, name, args) {
    if (!host.authorized() || !ready || loading || saving) return;
    const current = W.checkpoint(host),
      ticket = request;
    saving = true;
    enableSettings(false);
    $(messageId).textContent = "保存中…";
    try {
      if (name === "card_admin_guest_browse_save") {
        const r = await db.rpc(name, args);
        if (r.error) throw r.error;
        if (current()) renderGuestBrowse(r.data);
      } else {
        const section =
          name === "card_admin_cleanup_save_v179"
            ? "cleanup"
            : name === "card_admin_registration_capacity_save"
              ? "capacity"
              : null;
        const revisions = section
          ? Object.fromEntries(
              snapshots.map((r) => [r.database, r.data[section].revision]),
            )
          : undefined;
        const result = await api.settings(
          scope,
          name,
          args,
          revisions,
          snapshots.map((row) => row.database),
        );
        if (!current() || ticket !== request) return;
        if (result.complete !== true) {
          ready = false;
          $(messageId).textContent =
            "DBごとの結果：" +
            result.results
              .map(
                (r) =>
                  r.label +
                  "：" +
                  (r.success ? "保存済み" : r.message || "未確認"),
              )
              .join(" ／ ") +
            "。状態を更新して確認してください。";
          return;
        }
        if (
          !Array.isArray(result.results) ||
          result.results.length !== snapshots.length ||
          !result.results.every(
            (r) =>
              r.success && snapshots.some((s) => s.database === r.database),
          )
        )
          throw Error("保存結果のDBを確認できません。");
        for (const row of result.results) {
          const d = snapshots.find((s) => s.database === row.database).data;
          if (
            (name === "card_admin_set_maintenance" &&
              row.data?.maintenance !== args.p_enabled) ||
            (name === "card_admin_set_registration_mode" &&
              row.data?.mode !== args.p_mode) ||
            (section &&
              (!Number.isSafeInteger(row.data?.revision) ||
                row.data.revision <= d[section].revision ||
                row.data.enabled !== args.p_enabled ||
                (section === "cleanup" &&
                  row.data.inactive_days !== args.p_inactive_days) ||
                (section === "capacity" &&
                  (row.data.window_minutes !== args.p_window_minutes ||
                    row.data.max_registrations !== args.p_max_registrations))))
          )
            throw Error(
              "保存後の設定を確認できません。状態を更新してください。",
            );
          if (name === "card_admin_set_maintenance")
            Object.assign(d.settings, {
              maintenance_enabled: args.p_enabled,
              maintenance_message: args.p_message,
              maintenance_ends_at: args.p_ends_at,
            });
          else if (name === "card_admin_set_registration_mode") {
            Object.assign(d.settings, {
              registration_enabled: args.p_mode === "open",
              invitation_registration_enabled: args.p_mode !== "closed",
              pause_message: args.p_message,
              database_limit_bytes: args.p_database_limit_bytes,
            });
            d.status = { ...row.data, mode: args.p_mode };
          } else if (name === "card_qr_admin_limit") {
            d.qr = { global_limit: args.p_limit };
          } else if (section) {
            if (!Number.isSafeInteger(row.data?.revision))
              throw Error(
                "保存後の設定を確認できません。状態を更新してください。",
              );
            d[section] = row.data;
          }
        }
        // Do not replace other forms with unsaved edits.
        const unsaved = forms
          .filter((id) => id !== formId && dirty.has(id))
          .map((id) => [
            $(id),
            [...$(id).querySelectorAll("input,select,textarea")].map((c) => [
              c,
              c.value,
              c.checked,
            ]),
          ]);
        renderSnapshots();
        for (const [, controls] of unsaved)
          for (const [control, value, checked] of controls) {
            control.value = value;
            control.checked = checked;
          }
      }
      if (!current() || ticket !== request) return;
      host.invalidateUsage();
      dirty.delete(formId);
      $(messageId).textContent = "選択した範囲に保存しました。";
    } catch (error) {
      if (current()) {
        ready = false;
        $(messageId).textContent =
          host.errorText(error) +
          " 保存結果が不明な場合は状態を更新してください。";
      }
    } finally {
      if (current()) {
        saving = false;
        enableSettings(ready);
        $("operations-target").disabled = false;
      }
    }
  }
  const fail = (id, error) => ($(id).textContent = host.errorText(error));
  $("maintenance-controls").onsubmit = (e) => {
    e.preventDefault();
    try {
      const text = $("maintenance-admin-message").value.trim();
      if (!text || text.length > 500)
        throw Error("案内文は1〜500文字で入力してください。");
      save(forms[0], "maintenance-save-message", "card_admin_set_maintenance", {
        p_enabled: $("maintenance-enabled").checked,
        p_message: text,
        p_ends_at: W.utcDate($("maintenance-ends-at").value),
      });
    } catch (error) {
      fail("maintenance-save-message", error);
    }
  };
  $("maintenance-stop").onclick = () =>
    save(forms[0], "maintenance-save-message", "card_admin_set_maintenance", {
      p_enabled: false,
      p_message: maintenance?.message || "メンテナンス中です。",
      p_ends_at: null,
    });
  $("registration-controls").onsubmit = (e) => {
    e.preventDefault();
    const mode = $("registration-mode").value,
      text = $("registration-message").value.trim(),
      raw = $("registration-db-limit").value;
    const limit = raw === "" ? null : Number(raw) * 1000000;
    if (
      !["open", "invitation", "closed"].includes(mode) ||
      !text ||
      text.length > 200 ||
      (limit !== null &&
        (!Number.isSafeInteger(limit) ||
          limit < 1000000 ||
          limit > 1099511627776))
    ) {
      fail(
        "registration-save-message",
        Error("受付方法・案内文・容量を確認してください。"),
      );
      return;
    }
    save(
      forms[1],
      "registration-save-message",
      "card_admin_set_registration_mode",
      { p_mode: mode, p_message: text, p_database_limit_bytes: limit },
    );
  };
  $("registration-capacity-controls").onsubmit = (e) => {
    e.preventDefault();
    const minutes = Number($("registration-capacity-minutes").value),
      maximum = Number($("registration-capacity-maximum").value);
    if (
      !Number.isInteger(minutes) ||
      minutes < 1 ||
      minutes > 1440 ||
      !Number.isInteger(maximum) ||
      maximum < 1 ||
      maximum > 10000
    ) {
      fail(
        "registration-capacity-message",
        Error("集計期間は1〜1440分、発行数は1〜10000件で入力してください。"),
      );
      return;
    }
    save(
      forms[2],
      "registration-capacity-message",
      "card_admin_registration_capacity_save",
      {
        p_enabled: $("registration-capacity-enabled").checked,
        p_window_minutes: minutes,
        p_max_registrations: maximum,
      },
    );
  };
  $("cleanup-controls").onsubmit = (e) => {
    e.preventDefault();
    const days = Number($("cleanup-days").value);
    if (!Number.isInteger(days) || days < 1 || days > 3650) {
      fail(
        "cleanup-message",
        Error("未利用日数は1〜3650日で入力してください。"),
      );
      return;
    }
    save(
      "cleanup-controls",
      "cleanup-message",
      "card_admin_cleanup_save_v179",
      { p_enabled: $("cleanup-enabled").checked, p_inactive_days: days },
    );
  };
  $("guest-browse-controls").onsubmit = (e) => {
    e.preventDefault();
    save(forms[3], "guest-browse-message", "card_admin_guest_browse_save", {
      p_enabled: $("guest-browse-enabled").checked,
      p_revision: guestBrowseRevision,
    });
  };
  $("registration-free-preset").onclick = () => {
    $("registration-db-limit").value = "450";
    dirty.add(forms[1]);
  };
  $("qr-global-unlimited").addEventListener("change", () => {
    $("qr-global-limit").disabled = $("qr-global-unlimited").checked || !ready;
  });
  $("qr-global-controls").onsubmit = (e) => {
    e.preventDefault();
    const limit = $("qr-global-unlimited").checked
      ? null
      : Number($("qr-global-limit").value);
    if (
      limit !== null &&
      (!Number.isInteger(limit) || limit < 0 || limit > 100000)
    ) {
      fail("qr-global-message", Error("上限は0〜100000件で入力してください。"));
      return;
    }
    save("qr-global-controls", "qr-global-message", "card_qr_admin_limit", {
      p_limit: limit,
    });
  };
  let invitationBusy = false,
    invitationEpoch = 0;
  const invitationText = (url) => `フォローとご連絡ありがとうございます。
添付のリンク（招待URL）よりご登録をお願いします。
※招待URLは一度のみ有効です。招待URLの再発行は受け付けておりません。あらかじめご了承ください。

${url}`;
  function renderInvitations(rows) {
    const root = $("invitation-list");
    root.replaceChildren();
    const pending = rows.filter((row) =>
      ["ready", "claimed"].includes(row.state),
    );
    const completed = rows.filter((row) => row.state === "completed");
    const other = rows.filter(
      (row) => !["ready", "claimed", "completed"].includes(row.state),
    );
    const current = W.checkpoint(host);
    function table(items) {
      const wrap = document.createElement("div");
      wrap.className = "invitation-table-wrap";
      const table = document.createElement("table");
      table.className = "invitation-table";
      const head = table.createTHead().insertRow();
      for (const title of ["状態", "発行日時", "有効期限", "操作"]) {
        const th = document.createElement("th");
        th.scope = "col";
        th.textContent = title;
        head.append(th);
      }
      const body = table.createTBody();
      for (const row of items) {
        const tr = body.insertRow();
        tr.dataset.invitationState = row.state;
        const status = tr.insertCell();
        const tag = document.createElement("span");
        tag.className = "invitation-state-tag";
        tag.textContent =
          {
            ready: "未登録",
            claimed: "登録中",
            completed: "登録済み",
            revoked: "無効",
            expired: "期限切れ",
          }[row.state] || "確認が必要";
        status.append(tag);
        for (const value of [row.created_at, row.expires_at]) {
          const cell = tr.insertCell();
          cell.className = "invitation-date";
          for (const part of String(host.timestamp(value)).split(/\s+/)) {
            const span = document.createElement("span");
            span.textContent = part;
            cell.append(span);
          }
        }
        const action = tr.insertCell();
        if (["ready", "claimed"].includes(row.state)) {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = "無効にする";
          button.onclick = async () => {
            if (
              !current() ||
              !confirm(
                "この招待URLを無効にします。開始済みの登録も完了できなくなります。",
              )
            )
              return;
            button.disabled = true;
            try {
              const result = await db.rpc("card_admin_invitation_revoke", {
                p_id: row.id,
              });
              if (!current()) return;
              if (result.error) throw result.error;
              await loadInvitations();
            } catch (error) {
              if (current())
                $("invitation-message").textContent = host.errorText(error);
            } finally {
              if (current()) button.disabled = false;
            }
          };
          action.append(button);
        } else action.textContent = "—";
      }
      wrap.append(table);
      return wrap;
    }
    const title = document.createElement("h3");
    title.textContent = `未登録・登録中（${pending.length}件）`;
    root.append(title);
    if (pending.length) root.append(table(pending));
    else {
      const empty = document.createElement("p");
      empty.textContent = "未登録・登録中の招待はありません。";
      root.append(empty);
    }
    for (const [label, items] of [
      ["登録済み", completed],
      ["期限切れ・無効など", other],
    ]) {
      if (!items.length) continue;
      const details = document.createElement("details");
      details.className = "invitation-history";
      const summary = document.createElement("summary");
      summary.textContent = `${label}（${items.length}件）`;
      details.append(summary, table(items));
      root.append(details);
    }
  }
  async function loadInvitations() {
    if (!host.authorized() || invitationBusy) return;
    const current = host.generation(),
      epoch = invitationEpoch;
    invitationBusy = true;
    $("invitation-reload").disabled = true;
    try {
      const { data, error } = await db.rpc("card_admin_invitation_list");
      if (error) throw error;
      if (current !== host.generation() || !host.authorized()) return;
      if (!Array.isArray(data)) throw Error("招待一覧を確認できませんでした。");
      renderInvitations(data);
    } catch (error) {
      if (current === host.generation() && host.authorized())
        $("invitation-message").textContent = host.errorText(error);
    } finally {
      if (epoch === invitationEpoch) {
        invitationBusy = false;
        $("invitation-reload").disabled = false;
      }
    }
  }
  $("invitation-reload").onclick = loadInvitations;
  $("invitation-copy").onclick = async () => {
    if (!host.authorized() || !$("invitation-url").value) return;
    const current = W.checkpoint(host);
    try {
      await navigator.clipboard.writeText(
        invitationText($("invitation-url").value),
      );
      if (current())
        $("invitation-message").textContent =
          "案内文と招待URLをコピーしました。";
    } catch {
      if (current())
        $("invitation-message").textContent =
          "コピーできませんでした。「送信用の案内文」を選択してコピーしてください。";
    }
  };
  $("invitation-create").onsubmit = async (event) => {
    event.preventDefault();
    if (!host.authorized() || $("invitation-issue").disabled) return;
    const current = host.generation(),
      days = Number($("invitation-days").value);
    if (!Number.isInteger(days) || days < 1 || days > 30) return;
    if (
      $("invitation-url").value &&
      !confirm(
        "前の招待URLは再表示できなくなります。保存・コピー済みの場合だけ続けてください。",
      )
    )
      return;
    $("invitation-issue").disabled = true;
    $("invitation-message").textContent = "発行中…";
    $("invitation-url").value = "";
    $("invitation-copy-text").value = "";
    $("invitation-result").hidden = true;
    try {
      // 公開先を先に検証し、設定不備で使えないURLを発行しません。
      const publicSiteUrl =
        String(host.config.publicSiteUrl || "").trim() ||
        "https://iprimaker.github.io/card-management/";
      const url = new URL(publicSiteUrl);
      if (
        url.protocol !== "https:" &&
        !["localhost", "127.0.0.1"].includes(url.hostname)
      )
        throw Error("一般サイトのURLを確認してください。");
      const { data, error } = await db.rpc("card_admin_invitation_create", {
        p_days: days,
      });
      if (error) throw error;
      if (current !== host.generation() || !host.authorized()) return;
      if (!/^[0-9a-f]{64}$/.test(data?.token || ""))
        throw Error("招待URLを発行できませんでした。");
      url.search = "";
      url.searchParams.set("view", "invite");
      const selectedDB = window.CARD_OPS_ADMIN.database();
      if (selectedDB !== "main") url.searchParams.set("db", selectedDB);
      url.hash = "invite=" + data.token;
      $("invitation-url").value = url.href;
      $("invitation-copy-text").value = invitationText(url.href);
      $("invitation-result").hidden = false;
      $("invitation-message").textContent =
        "招待URLを発行しました。有効期限：" + host.timestamp(data.expires_at);
      await loadInvitations();
    } catch (error) {
      if (current === host.generation() && host.authorized())
        $("invitation-message").textContent = host.errorText(error);
    } finally {
      if (current === host.generation() && host.authorized())
        $("invitation-issue").disabled = false;
    }
  };

  document.addEventListener("admin-page-changed", (event) => {
    if (event.detail.page === "operations") {
      load();
      loadInvitations();
    }
  });
  document.addEventListener("admin-session-reset", () => {
    request++;
    revision++;
    invitationEpoch++;
    loading = saving = ready = invitationBusy = false;
    dirty.clear();
    maintenance = null;
    capacityRevision = guestBrowseRevision = null;
    configuredRegistrationMode = null;
    snapshots = [];
    entries = [];
    scope = "all";
    $("operations-overview").replaceChildren();
    forms.forEach((id) => $(id).reset());
    root.querySelectorAll("button,input,select,textarea").forEach((control) => {
      control.disabled = false;
    });
    enableSettings(false);
    for (const id of [
      "operations-status",
      "registration-state",
      "maintenance-state",
      "registration-save-message",
      "registration-capacity-message",
      "registration-capacity-state",
      "maintenance-save-message",
      "guest-browse-message",
      "guest-browse-state",
      "invitation-message",
    ])
      $(id).textContent = "";
    $("invitation-create").reset();
    $("invitation-url").value = "";
    $("invitation-copy-text").value = "";
    $("invitation-result").hidden = true;
    $("invitation-list").replaceChildren();
  });
  if (!root.hidden && host.authorized()) {
    load();
    loadInvitations();
  }
});
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== card-visibility-admin.js ===== */
try {
/* 公開設定・承認。既存RPC・revisionによる競合検出を維持する。 */
window.ADMIN_WORKFLOW.mount((host) => {
  "use strict";
  const W = window.ADMIN_WORKFLOW,
    root = document.getElementById("admin-visibility");
  root.innerHTML = `<div class="section-heading">
<div>
<h1>公開設定・承認</h1>
<p>追加候補の承認と、登録済みカード・コーデの公開設定を管理します。</p>
</div>
<button type="button" data-refresh>一覧を更新</button>
</div>
<p class="publishing-explanation">発売前・シークレットの公開設定はこちらで管理します。情報修正や手動追加の保留候補は<button type="button" data-manual-pending>手動追加のカード候補</button>で確認できます。</p>
<p data-status role="status" aria-live="polite">
</p>
<div class="publishing-layout">
<aside class="publishing-list">
<label>カード・コーデを探す<input type="search" data-search placeholder="名前・番号で検索">
</label>
<div class="publishing-tabs" role="group" aria-label="承認の状態">
<button type="button" data-tab="pending">確認待ち</button>
<button type="button" data-tab="restricted">制限中</button>
<button type="button" data-tab="all">すべて</button>
</div>
<label>対象<select data-kind>
<option value="all">カード・コーデ</option>
<option value="card">カード</option>
<option value="coordinate">コーデ</option>
</select>
</label>
<p data-count class="muted">
</p>
<div data-list class="publishing-items">
</div>
<button type="button" data-more hidden>さらに表示</button>
</aside>
<article class="publishing-editor">
<div data-empty class="empty-state">一覧からカード・コーデを選択してください。</div>
<div data-editor hidden>
<div class="publishing-card-heading">
<span data-state class="status-chip">
</span>
<h2 data-name>
</h2>
<p data-code class="muted">
</p>
</div>
<form>
<section class="editor-section">
<h3>1. 公開日時</h3>
<p>承認済みの設定は、開始日時から公開日時まで適用します。日本時間で入力してください。公開日時は空欄にできます。空欄の場合は「公開日時未定」と表示し、解除するまで非表示を続けます。</p>
<div class="field-grid">
<label>非表示を開始する日時<input type="datetime-local" name="starts_at" step="60" required>
</label>
<label>公開する日時<input type="datetime-local" name="ends_at" step="60">
</label>
</div>
</section>
<section class="editor-section">
<h3>2. 非表示にする内容</h3>
<div class="visibility-options">
<label>
<input type="checkbox" name="hide_image">
<span>
<strong>画像</strong>
<small>表面・裏面を案内表示に変更</small>
</span>
</label>
<label>
<input type="checkbox" name="hide_name">
<span>
<strong>名前</strong>
<small>公開準備中の表記に変更</small>
</span>
</label>
<label>
<input type="checkbox" name="hide_details">
<span>
<strong>詳細情報</strong>
<small>番号・キャラクター・楽曲などを非表示</small>
</span>
</label>
</div>
<label>非公開の理由<select name="reason">
<option value="secret">シークレット</option>
<option value="parallel">パラレルカードのため</option>
<option value="prerelease">発売・配布開始前</option>
<option value="review">情報を確認中</option>
</select>
</label>
</section>
<section class="editor-section">
<h3>表示イメージ</h3>
<div class="visibility-preview">
<p data-preview>
</p>
</div>
</section>
<details class="evidence-panel">
<summary>調査根拠・追加元を確認</summary>
<div data-evidence>
</div>
</details>
<label>保存後の状態<select name="state">
<option value="pending">確認待ちのまま保存</option>
<option value="approved">承認して適用</option>
<option value="rejected">却下・設定解除</option>
</select>
</label>
<p class="publishing-explanation">確認待ち：候補を保留します。承認：公開設定を適用し、未登録のカードは正式登録します。却下・設定解除：未登録候補は登録せず、登録済みの情報は削除せずに公開制限を解除します。</p>
<p data-save-status role="status" aria-live="polite">
</p>
<div class="publishing-save">
<button type="submit" class="primary">設定を保存</button>
<button type="button" data-approve class="primary" hidden>承認して正式登録</button>
</div>
</form>
</div>
</article>
</div>`;
  const $ = (selector) => root.querySelector(selector),
    form = $("form"),
    f = form.elements;
  let rows = [],
    reviews = new Map(),
    selectedId = null,
    selected = null,
    tab = "pending",
    limit = 60;
  let dirty = false,
    busy = false,
    loading = false,
    request = 0,
    stale = false;
  let transitionTimer = null;
  function reviewStatus(review, now = Date.now()) {
    if (!review) return "未設定";
    if (review.state === "pending") return "確認待ち";
    if (review.state === "rejected") return "却下・設定解除";
    if (review.state !== "approved") return "確認が必要";
    if (
      !["hide_image", "hide_name", "hide_details"].some(
        (key) => review[key] === true,
      )
    )
      return "公開中";
    const start = Date.parse(review.starts_at),
      end = Date.parse(review.ends_at);
    if (!Number.isFinite(start) || review.ends_at && !Number.isFinite(end))
      return "日時の確認が必要";
    if (Number.isFinite(end) && end <= now) return "公開中";
    if (start > now) return "制限予定";
    return "制限中";
  }
  function scheduleTransition() {
    clearTimeout(transitionTimer);
    transitionTimer = null;
    if (document.hidden || root.hidden || !host.authorized()) return;
    const now = Date.now();
    let next = Infinity;
    for (const review of reviews.values()) {
      if (
        review.state !== "approved" ||
        !["hide_image", "hide_name", "hide_details"].some(
          (key) => review[key] === true,
        )
      )
        continue;
      for (const value of [review.starts_at, review.ends_at]) {
        const time = Date.parse(value);
        if (time > now && time < next) next = time;
      }
    }
    if (Number.isFinite(next))
      transitionTimer = setTimeout(
        () => {
          if (document.hidden || !host.authorized() || root.hidden) return;
          paintList();
          if (selectedId)
            $("[data-state]").textContent = reviewStatus(selected);
          scheduleTransition();
        },
        Math.min(Math.max(1, next - now), 2147483647),
      );
  }
  const normalize = (value) =>
    String(value || "")
      .normalize("NFKC")
      .toLowerCase();
  W.protect(
    "visibility",
    () => dirty,
    () => busy,
    () => {
      dirty = false;
    },
  );
  function allowDiscard() {
    return !dirty || confirm("未保存の変更を破棄しますか？");
  }
  function kind(card) {
    return card.target_kind === "coordinate" ? "coordinate" : "card";
  }
  function paintList() {
    if (selectedId) $("[data-state]").textContent = reviewStatus(selected);
    const query = normalize($("[data-search]").value),
      target = $("[data-kind]").value;
    const filtered = rows.filter(
      (card) =>
        (tab === "all" ||
          (tab === "restricted"
            ? reviewStatus(card.review) === "制限中"
            : card.review?.state === "pending")) &&
        (target === "all" || kind(card) === target) &&
        normalize([card.id, card.code, card.name].join(" ")).includes(query),
    );
    $("[data-list]").replaceChildren();
    for (const card of filtered.slice(0, limit)) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "publishing-item";
      button.setAttribute("aria-pressed", String(selectedId === card.id));
      for (const [tag, value] of [
        [
          "small",
          (kind(card) === "coordinate" ? "コーデ" : "カード") +
            " · " +
            reviewStatus(card.review),
        ],
        ["strong", card.name || "名前未取得"],
        ["span", card.code || card.id],
      ]) {
        const element = document.createElement(tag);
        element.textContent = value;
        button.append(element);
      }
      button.onclick = () => {
        if (!busy && !loading && selectedId !== card.id && allowDiscard())
          choose(card.id);
      };
      $("[data-list]").append(button);
    }
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "該当するカード・コーデはありません。";
      $("[data-list]").append(empty);
    }
    $("[data-count]").textContent = filtered.length + "件";
    $("[data-more]").hidden = filtered.length <= limit;
    root
      .querySelectorAll("[data-tab]")
      .forEach((button) =>
        button.setAttribute("aria-pressed", String(button.dataset.tab === tab)),
      );
  }
  function preview() {
    const hiding = ["hide_image", "hide_name", "hide_details"].filter(
      (key) => f[key].checked,
    );
    f.ends_at.required = false;
    const names = {
      hide_image: "画像",
      hide_name: "名前",
      hide_details: "詳細情報",
    };
    const until = f.ends_at.value
      ? f.ends_at.value.replace("T", " ") + "（日本時間）"
      : "未定";
    $("[data-preview]").textContent =
      f.state.value === "rejected"
        ? "公開制限を解除します。登録済みの情報は削除しません。"
        : f.state.value === "pending"
          ? selected?.proposed_card && !selected.registered_at
            ? "確認待ちとして保留します。正式登録・公開は承認後に行います。"
            : "確認待ちとして保留します。登録済みの情報には確認待ちの公開制限が適用されます。"
          : hiding.length
            ? hiding.map((key) => names[key]).join("・") +
              "を非表示にします。公開日時：" +
              until
            : "画像・名前・詳細情報を通常どおり表示します。";
  }
  function choose(id) {
    const card = rows.find((row) => row.id === id);
    if (!card) return;
    selectedId = id;
    selected = reviews.get(id) || null;
    dirty = false;
    $("[data-empty]").hidden = true;
    $("[data-editor]").hidden = false;
    $("[data-name]").textContent = card.name || "名前未取得";
    $("[data-code]").textContent = card.code || id;
    $("[data-state]").textContent = reviewStatus(selected);
    f.starts_at.value = W.localDate(selected?.starts_at || new Date());
    f.ends_at.value = W.localDate(selected?.ends_at);
    f.reason.value = selected?.reason || "prerelease";
    f.state.value = selected?.state || "approved";
    for (const key of ["hide_image", "hide_name", "hide_details"])
      f[key].checked = selected?.[key] ?? key === "hide_image";
    $("[data-approve]").hidden = !(
      selected?.proposed_card && !selected.registered_at
    );
    $("[data-save-status]").textContent = "";
    $("[data-evidence]").replaceChildren();
    for (const text of [
      "対象：" + (kind(card) === "coordinate" ? "コーデ" : "カード"),
      "追加元：" + (selected?.batch_key || "既存登録情報"),
      "調査根拠：" + (selected?.evidence || "未取得"),
      "発売・配布開始：" +
        (W.localDate(selected?.release_at).replace("T", " ") || "未取得"),
    ]) {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      $("[data-evidence]").append(paragraph);
    }
    paintList();
    preview();
  }
  async function load({ discard = false } = {}) {
    if (!host.authorized() || loading || (dirty && !discard)) return false;
    const current = W.checkpoint(host),
      id = ++request;
    loading = true;
    $("[data-status]").textContent = "公開設定を読み込み中…";
    const unlock = W.lock(root);
    try {
      const response = await host.client().rpc("card_visibility_admin_state");
      if (!current() || id !== request) return false;
      if (response.error) throw response.error;
      if (
        !Array.isArray(response.data?.cards) ||
        !Array.isArray(response.data?.reviews)
      )
        throw Error("公開設定の形式を確認できませんでした。");
      reviews = new Map(
        response.data.reviews.map((review) => [review.card_id, review]),
      );
      const all = new Map(
        response.data.cards.map((card) => [
          card.id,
          { ...card, review: reviews.get(card.id) },
        ]),
      );
      for (const review of reviews.values())
        if (!all.has(review.card_id))
          all.set(review.card_id, {
            ...review.proposed_card,
            id: review.card_id,
            review,
          });
      rows = [...all.values()].sort(
        (a, b) =>
          Number(b.review?.state === "pending") -
            Number(a.review?.state === "pending") ||
          String(a.code || a.id).localeCompare(String(b.code || b.id), "ja"),
      );
      dirty = stale = false;
      paintList();
      scheduleTransition();
      if (selectedId && all.has(selectedId)) choose(selectedId);
      else {
        selectedId = selected = null;
        $("[data-editor]").hidden = true;
        $("[data-empty]").hidden = false;
      }
      $("[data-status]").textContent =
        "制限中には、現在の時刻が制限期間内で、画像・名前・詳細のいずれかを非表示にしているものを表示します。公開中・制限予定は「すべて」から確認できます。";
      return true;
    } catch (error) {
      if (current() && id === request)
        $("[data-status]").textContent = host.errorText(error);
      return false;
    } finally {
      if (id === request) {
        loading = false;
        unlock();
      }
    }
  }
  async function save(approve) {
    if (busy || loading || !selectedId || !host.authorized()) return;
    if (stale) {
      $("[data-save-status]").textContent =
        "保存結果を再取得してから編集してください。一覧を更新してください。";
      return;
    }
    const input = {
      card_id: selectedId,
      revision: selected?.revision || null,
      state: approve ? "approved" : f.state.value,
      reason: f.reason.value,
    };
    try {
      input.starts_at = W.utcDate(f.starts_at.value);
      input.ends_at = W.utcDate(f.ends_at.value);
      for (const key of ["hide_image", "hide_name", "hide_details"])
        input[key] = f[key].checked;
      if (
        !input.starts_at
      )
        throw Error("開始日時を入力してください。");
      if (input.ends_at && input.ends_at <= input.starts_at)
        throw Error("公開日時は開始日時より後にしてください。");
    } catch (error) {
      $("[data-save-status]").textContent = host.errorText(error);
      return;
    }
    const current = W.checkpoint(host),
      id = request;
    busy = true;
    const unlock = W.lock(root);
    $("[data-save-status]").textContent = "保存中…";
    try {
      const response = await host
        .client()
        .rpc("card_visibility_admin_save", { p_input: input });
      if (!current() || id !== request) return;
      if (response.error) throw response.error;
      if (response.data !== true)
        throw Error("保存結果を確認できませんでした。");
      dirty = false;
      stale = true;
      host.invalidateCatalog?.();
      host.invalidateUsage();
      // 保存成功と再取得失敗を区別し、二重の承認操作を避ける。
      const refreshed = await load({ discard: true });
      if (!current()) return;
      $("[data-save-status]").textContent = refreshed
        ? "保存しました。同じ追加元の登録情報は一つにまとめて表示されます。"
        : "保存しましたが、最新状態を取得できませんでした。一覧を更新してください。";
    } catch (error) {
      if (current() && id === request)
        $("[data-save-status]").textContent = host.errorText(error);
    } finally {
      if (current()) {
        busy = false;
        unlock();
      }
    }
  }
  form.onsubmit = (event) => {
    event.preventDefault();
    save(false);
  };
  $("[data-approve]").onclick = () => save(true);
  $("[data-manual-pending]").onclick = () => {
    host.showPage("manual");
  };
  $("[data-refresh]").onclick = () => {
    if (!busy && !loading && allowDiscard()) load({ discard: true });
  };
  $("[data-search]").oninput = $("[data-kind]").onchange = () => {
    limit = 60;
    paintList();
  };
  $("[data-more]").onclick = () => {
    limit += 60;
    paintList();
  };
  root.querySelectorAll("[data-tab]").forEach((button) => {
    button.onclick = () => {
      tab = button.dataset.tab;
      limit = 60;
      paintList();
    };
  });
  form.addEventListener("input", () => {
    dirty = true;
    preview();
    $("[data-save-status]").textContent = "未保存の変更があります。";
  });
  document.addEventListener("admin-page-changed", (event) => {
    if (event.detail.page === "visibility") {
      load();
      paintList();
      scheduleTransition();
    } else {
      clearTimeout(transitionTimer);
      transitionTimer = null;
    }
  });
  document.addEventListener("admin-session-reset", () => {
    request++;
    clearTimeout(transitionTimer);
    transitionTimer = null;
    rows = [];
    reviews.clear();
    selectedId = selected = null;
    dirty = busy = loading = stale = false;
    form.reset();
    $("[data-search]").value = "";
    $("[data-kind]").value = "all";
    tab = "pending";
    limit = 60;
    root.querySelectorAll("button,input,select").forEach((control) => {
      control.disabled = false;
    });
    for (const selector of ["[data-list]", "[data-evidence]"])
      $(selector).replaceChildren();
    for (const selector of [
      "[data-status]",
      "[data-save-status]",
      "[data-count]",
      "[data-name]",
      "[data-code]",
      "[data-state]",
      "[data-preview]",
    ])
      $(selector).textContent = "";
    $("[data-editor]").hidden = true;
    $("[data-empty]").hidden = false;
  });
  document.addEventListener("visibilitychange", () => {
    if(document.hidden){clearTimeout(transitionTimer);return;}
    if (!root.hidden && host.authorized()) {
      paintList();
      scheduleTransition();
    }
  });
  window.addEventListener("focus", () => {
    if (!root.hidden && host.authorized()) {
      paintList();
      scheduleTransition();
    }
  });
  if (!root.hidden && host.authorized()) load();
});
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== private-qr-admin.js ===== */
try {
(() => {
  "use strict";
  const host = () => window.CARD_VISIBILITY_ADMIN_HOST;
  const root = document.getElementById("admin-users");
  if (!root) return;
  const style = document.createElement("style");
  style.textContent =
    ".qr-user-limit-button{margin-right:6px;white-space:nowrap;font-size:11px;padding:5px 8px}.qr-user-limit-dialog{box-sizing:border-box;width:min(420px,calc(100vw - 28px));max-height:85dvh;overflow:auto;border:1px solid #e7dfec;border-radius:16px;padding:22px;color:#51465b;background:#fff}.qr-user-limit-dialog::backdrop{background:#30213c88}.qr-user-limit-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}.qr-user-limit-heading h2{font-size:18px;margin:0}.qr-user-limit-heading button{border:0;background:transparent;font-size:22px;color:#95859f;padding:0}.qr-user-limit-dialog form{display:grid;gap:14px;margin-top:18px}.qr-user-limit-dialog label{display:grid;gap:6px;font-size:12px}.qr-user-limit-dialog input,.qr-user-limit-dialog select{box-sizing:border-box;width:100%;padding:10px;border:1px solid #e7dfec;border-radius:8px;font-size:16px}.qr-user-limit-dialog p{font-size:12px;line-height:1.8;overflow-wrap:anywhere}.qr-user-limit-dialog small{font-size:11px;color:#8b7c97;line-height:1.8}.qr-user-limit-dialog [hidden]{display:none!important}.qr-user-entries{margin:12px 0;font-size:12px}.qr-user-entries summary{cursor:pointer}.qr-user-entries [data-list]{max-height:220px;overflow:auto}.qr-user-entry{display:flex;gap:7px;align-items:baseline;padding:7px 0;border-bottom:1px solid #eee7f2}.qr-user-entry small{flex:none;background:#f3edf8;border-radius:4px;padding:2px 5px;font-size:10px}.qr-user-entry span{min-width:0;overflow-wrap:anywhere}";
  document.head.append(style);
  const modal = document.createElement("dialog");
  modal.className = "qr-user-limit-dialog";
  modal.setAttribute("aria-labelledby", "qr-user-limit-title");
  modal.innerHTML =
    '<div class="qr-user-limit-heading"><h2 id="qr-user-limit-title">QRコードの個別上限</h2><button type="button" data-close aria-label="閉じる">×</button></div><p data-person></p><p data-current></p><details class="qr-user-entries"><summary>登録済みQR一覧</summary><p data-list-status role="status"></p><div data-list></div></details><form><label>適用する上限<select name="mode"><option value="default">共通設定を使う</option><option value="limited">件数を指定する</option><option value="unlimited">この登録者だけ上限なし</option></select></label><label data-number hidden>登録上限数<input name="limit" type="number" min="0" max="100000" step="1" value="100"></label><small>カード・コーデ・パーツ・セーブコードの合計です。0件は新規登録を停止します。上限を下げても登録済みのQRは削除されません。</small><button type="submit" class="primary">保存</button></form><p data-status role="status" aria-live="polite"></p>';
  document.body.append(modal);
  const form = modal.querySelector("form"),
    fields = form.elements,
    status = modal.querySelector("[data-status]");
  let target = null,
    admin = null,
    adminSession = null,
    generation = 0,
    busy = false;
  const count = (n) =>
    n === null ? "上限なし" : Number(n).toLocaleString("ja-JP") + "件";
  const validAdmin = (user) =>
    host()?.authorized() &&
    host()?.user() === user &&
    (adminSession === null || host()?.generation() === adminSession);
  function modeChanged() {
    const yes = fields.mode.value === "limited";
    modal.querySelector("[data-number]").hidden = !yes;
    fields.limit.disabled = !yes;
    fields.limit.required = yes;
  }
  fields.mode.onchange = modeChanged;
  modal.querySelector("[data-close]").onclick = () => modal.close();
  modal.addEventListener("close", () => {
    busy = false;
    form.querySelector("[type=submit]").disabled = false;
    generation++;
    target = null;
    admin = null;
    adminSession = null;
    status.textContent = "";
    form.reset();
    modal.querySelector("[data-list]").replaceChildren();
    modal.querySelector(".qr-user-entries").open = false;
  });
  function mount() {
    for (const del of root.querySelectorAll("[data-delete-user]")) {
      const cell = del.parentElement;
      if (cell.querySelector("[data-qr-user-limit]")) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "compact-button qr-user-limit-button";
      button.dataset.qrUserLimit = del.dataset.deleteUser;
      button.textContent = "QR上限";
      button.onclick = () => open(button);
      cell.insertBefore(button, del);
    }
  }
  async function open(button) {
    const user = host()?.user();
    if (!validAdmin(user) || busy) return;
    const request = ++generation,
      id = button.dataset.qrUserLimit;
    target = id;
    admin = user;
    adminSession = host().generation();
    modal.querySelector("[data-list]").replaceChildren();
    modal.querySelector("[data-list-status]").textContent = "";
    modal.querySelector(".qr-user-entries").open = false;
    modal.querySelector("[data-person]").textContent =
      button.closest("tr")?.querySelector(".user-identity")?.textContent ||
      "登録者";
    modal.querySelector("[data-current]").textContent = "";
    status.textContent = "確認しています…";
    form.hidden = true;
    modal.showModal();
    try {
      const r = await host()
        .client()
        .rpc("card_qr_admin_user_settings", { p_user: id });
      if (!validAdmin(user) || request !== generation || !modal.open) return;
      if (r.error || !r.data) throw Error();
      const data = r.data;
      fields.mode.value = data.override_present
        ? data.override_limit === null
          ? "unlimited"
          : "limited"
        : "default";
      fields.limit.value = data.override_limit ?? data.global_limit ?? 100;
      modeChanged();
      modal.querySelector("[data-current]").textContent =
        "共通：" +
        count(data.global_limit) +
        " ／ 適用中：" +
        count(data.effective_limit) +
        "（" +
        data.count +
        "件登録中・セーブコード" +
        data.save_count +
        "件・フレカ" +
        (data.friend_count || 0) +
        "件）";
      modal.querySelector("summary").textContent =
        "登録済みQR一覧（" +
        data.count +
        "件・フレカ" +
        (data.friend_count || 0) +
        "件）";
      form.hidden = false;
      status.textContent = "";
    } catch {
      if (request === generation)
        status.textContent =
          "設定を取得できませんでした。管理者認証と通信状態をご確認ください。";
    }
  }
  let listRequest = 0;
  modal
    .querySelector(".qr-user-entries")
    .addEventListener("toggle", async () => {
      if (
        !modal.querySelector(".qr-user-entries").open ||
        !target ||
        !validAdmin(admin)
      )
        return;
      const user = admin,
        id = target,
        request = generation,
        version = ++listRequest;
      const list = modal.querySelector("[data-list]"),
        msg = modal.querySelector("[data-list-status]");
      list.replaceChildren();
      msg.textContent = "読み込んでいます…";
      try {
        const all = [];
        for (let offset = 0; ; offset += 500) {
          const r = await host()
            .client()
            .rpc("card_qr_admin_user_list", { p_user: id, p_offset: offset });
          if (
            !validAdmin(user) ||
            request !== generation ||
            version !== listRequest ||
            !modal.open
          )
            return;
          if (r.error || !Array.isArray(r.data)) throw Error();
          all.push(...r.data);
          if (r.data.length < 500) break;
        }
        const labels = {
          aikatsu: "アイカツ",
          onegai: "おねがい",
          himitsu: "ひみつ",
          おねがい: "おねがい",
          ひみつ: "ひみつ",
          aipri: "アイプリ",
          primagi: "プリマジ",
          save: "セーブコード",
          friend: "フレカ",
          "aikatsu-save": "アイカツセーブ",
          "aipri-save": "アイプリセーブ",
          "primagi-save": "プリマジセーブ",
        };
        const kinds = {
          card: "カード",
          coordinate: "フルコーデ",
          part: "パーツ",
          save: "セーブコード",
          friend: "フレカ",
          "aikatsu-save": "アイカツセーブ",
          "aipri-save": "アイプリセーブ",
          "primagi-save": "プリマジセーブ",
        };
        for (const row of all) {
          const item = document.createElement("div");
          item.className = "qr-user-entry";
          const tag = document.createElement("small"),
            name = document.createElement("span");
          tag.textContent = labels[row.series] || "シリーズ未取得";
          name.textContent =
            row.name +
            (row.kind === "save" ? "" : " ／ " + (kinds[row.kind] || ""));
          item.append(tag, name);
          list.append(item);
        }
        msg.textContent = all.length ? "" : "登録済みQRコードはありません。";
      } catch {
        if (
          validAdmin(user) &&
          request === generation &&
          version === listRequest
        )
          msg.textContent =
            "一覧を取得できませんでした。通信状態を確認して開き直してください。";
      }
    });
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (busy || !target || !validAdmin(admin) || !form.reportValidity()) return;
    const user = admin,
      id = target,
      request = generation,
      mode = fields.mode.value;
    const limit = mode === "limited" ? Number(fields.limit.value) : null;
    if (
      mode === "limited" &&
      (!Number.isInteger(limit) || limit < 0 || limit > 100000)
    )
      return;
    busy = true;
    const button = form.querySelector("[type=submit]");
    button.disabled = true;
    status.textContent = "保存しています…";
    try {
      const r = await host().client().rpc("card_qr_admin_user_limit", {
        p_user: id,
        p_mode: mode,
        p_limit: limit,
      });
      if (!validAdmin(user) || request !== generation) return;
      if (r.error) throw r.error;
      for (const b of root.querySelectorAll("[data-qr-user-limit]"))
        if (b.dataset.qrUserLimit === id)
          b.textContent =
            mode === "default" ? "QR上限" : "QR上限：" + count(limit);
      modal.close();
    } catch {
      if (validAdmin(user) && request === generation)
        status.textContent =
          "保存できませんでした。管理者認証と通信状態をご確認ください。";
    } finally {
      if (validAdmin(user) && request === generation) {
        busy = false;
        button.disabled = false;
      }
    }
  };
  new MutationObserver(mount).observe(root, { childList: true, subtree: true });
  mount();
  document.addEventListener("admin-session-reset", () => {
    generation++;
    listRequest++;
    target = admin = adminSession = null;
    busy = false;
    if (modal.open) modal.close();
    form.reset();
    form.querySelector("[type=submit]").disabled = false;
    for (const selector of [
      "[data-person]",
      "[data-current]",
      "[data-status]",
      "[data-list-status]",
      "[data-list]",
    ])
      modal.querySelector(selector).replaceChildren();
  });
})();
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* ===== maintenance-warning-admin.js ===== */
try {
(() => {
  'use strict';
  const format=value=>value?new Date(Date.parse(value)+9*3600000).toISOString().slice(0,16):'';
  let host, panel, loaded=false, wasAuthorized=false, busy=false, loadPending=false, dirty=false;
  function mount() {
    const anchor=document.getElementById('maintenance-controls');
    if(!anchor)return false;
    panel=document.createElement('section');panel.className='maintenance-warning-admin';
    panel.innerHTML='<h3>メンテナンスの事前通知</h3><p>開始20分前から一般サイト全体に警告を表示します。日時は日本時間です。</p><form><label>開始予定日時<input name="start" type="datetime-local" required></label><label>終了予定日時（未定の場合は空欄）<input name="end" type="datetime-local"></label><label>詳細に表示する追加案内（任意）<textarea name="message" rows="3" maxlength="2000"></textarea></label><div class="maintenance-warning-admin-actions"><button class="primary" type="submit">通知予定を保存</button><button type="button" data-cancel>通知予定を解除</button></div></form><p role="status" data-status aria-live="polite"></p><p class="maintenance-warning-admin-note">この設定は予告通知用です。実際のメンテナンス開始・解除は、上のメンテナンスモードで操作してください。</p>';
    anchor.after(panel);
    panel.querySelector('form').addEventListener('input',()=>{dirty=true;});
    panel.querySelector('form').onsubmit=event=>{event.preventDefault();save(true);};
    panel.querySelector('[data-cancel]').onclick=()=>save(false);
    return true;
  }
  const status=text=>{panel.querySelector('[data-status]').textContent=text;};
  const setBusy=value=>{busy=value;panel.querySelectorAll('input,textarea,button').forEach(el=>el.disabled=value);};
  function fill(data) {
    dirty=false;
    const form=panel.querySelector('form');form.elements.start.value=format(data.starts_at);form.elements.end.value=format(data.ends_at);form.elements.message.value=data.message||'';
    status(data.enabled?'通知予定を登録しています。開始20分前から表示します。':'通知予定は登録されていません。');
  }
  async function load() {
    if(loadPending||busy||dirty||document.hidden||!host.authorized())return;
    loadPending=true;setBusy(true);
    try {const {data,error}=await host.client().rpc('card_album_maintenance_warning_schedule');if(error)throw error;if(!host.authorized())return;fill(data);loaded=true;}
    catch {status('通知予定を読み込めませんでした。初回SQLの実行と接続状況を確認し、画面を開き直してください。');}
    finally {loadPending=false;setBusy(!host.authorized());}
  }
  async function save(enabled) {
    if(busy||!host.authorized())return;
    const form=panel.querySelector('form'), start=form.elements.start.value,end=form.elements.end.value;
    const starts=start?new Date(start+'+09:00'):null,ends=end?new Date(end+'+09:00'):null;
    if(enabled&&(!starts||!Number.isFinite(starts.getTime())||starts.getTime()<=Date.now())){status('未来の開始予定日時を設定してください。');return;}
    if(enabled&&ends&&(!Number.isFinite(ends.getTime())||ends<=starts)){status('終了予定は開始予定より後に設定してください。');return;}
    setBusy(true);status('保存しています…');
    try {
      const {data,error}=await host.client().rpc('card_admin_maintenance_warning_save',{p_enabled:enabled,p_starts_at:enabled?starts.toISOString():null,p_ends_at:enabled&&ends?ends.toISOString():null,p_message:form.elements.message.value});
      if(error)throw error;
      if(!host.authorized())return;fill(data);loaded=true;status(enabled?'通知予定を保存しました。':'通知予定を解除しました。');
    }catch{status('保存できませんでした。管理者権限・初回SQLの実行・接続状況を確認してください。');}
    finally{setBusy(!host.authorized());}
  }
  function syncMaintenanceEditor(){
    host=window.CARD_VISIBILITY_ADMIN_HOST;
    if(!host?.client||!host?.authorized)return;
    if(!panel&&!mount())return;
    const authorized=host.authorized();
    if(!authorized){if(wasAuthorized){loaded=false;dirty=false;panel.querySelector('form').reset();status('管理者としてログインしてください。');}setBusy(true);}
    else {if(!wasAuthorized&&!loadPending)setBusy(false);if(!loaded&&!document.hidden&&!busy)load();}
    wasAuthorized=authorized;
  }
  document.addEventListener("admin-auth-changed",syncMaintenanceEditor);
  document.addEventListener("admin-host-ready",syncMaintenanceEditor);
  document.addEventListener("admin-page-changed",syncMaintenanceEditor);
  window.CARD_PAGE_LIFECYCLE.watch(()=>{syncMaintenanceEditor();if(wasAuthorized&&loaded&&!dirty&&!document.getElementById("admin-operations").hidden)void load();});

})();
} catch (error) {
  setTimeout(() => { throw error; }, 0);
}

/* Public browse URLs contain presentation filters only, never account/session data. */
(() => {
  if (window.CARD_BROWSE_LINKS) return;
  const labels = Object.freeze({aikatsu:"アイカツ！アンコール",onegai:"おねがいアイプリ",himitsu:"ひみつのアイプリ",
    "verse-onegai":"おねがいアイプリバース","verse-himitsu":"ひみつのアイプリバース","verse-primagi":"ワッチャプリマジ！",
    "all-cardlist":"アイカツ！","all-stars":"アイカツスターズ！","all-friends":"アイカツフレンズ！",
    "all-onparade":"アイカツオンパレード！","all-planet":"アイカツプラネット！","all-academy":"アイカツアカデミー！"});
  const keys = new Set(["series","type","rarity","category","brand","character","variant","songs","group","primagi-verse-compat"]);
  function cleanFilters(input) {
    if (!input || typeof input !== "object" || Array.isArray(input)) throw Error("絞り込み条件の形式を確認してください。");
    if (Object.keys(input).length > 24) throw Error("絞り込み条件が多すぎます。");
    const result = Object.create(null);
    for (const [key, value] of Object.entries(input)) {
      if (!keys.has(key) && !(key.startsWith("archive:") && key.length > 8 && key.length <= 100)) throw Error("絞り込み項目を確認してください。");
      const choices = Array.isArray(value) ? value : [value];
      if (choices.length > 32 || choices.some(s => typeof s !== "string" || s.length > 500 || /[\u0000-\u001f]/.test(s))) throw Error("絞り込み条件を確認してください。");
      const values = [...new Set(choices.filter(Boolean))];
      if (values.length) result[key] = values;
    }
    if (JSON.stringify(result).length > 6000) throw Error("条件が長すぎます。選択項目を減らしてください。");
    return result;
  }
  function parse(params) {
    const type = params.get("type") || "aikatsu";
    if (!Object.hasOwn(labels,type)) throw Error("指定されたシリーズを確認してください。");
    const q = params.get("q") || "";
    if (q.length > 500 || /[\u0000-\u001f]/.test(q)) throw Error("検索語を確認してください。");
    const raw = params.get("f");
    if (raw && raw.length > 6000) throw Error("絞り込み条件が長すぎます。");
    let filters;
    try { filters = cleanFilters(raw ? JSON.parse(raw) : {}); }
    catch { throw Error("URLの絞り込み条件を確認してください。"); }
    const size = params.get("size") || "20", columns = params.get("cols") || "3";
    if (!["20","50","100","all"].includes(size) || !["2","3"].includes(columns)) throw Error("表示設定を確認してください。");
    return {type,q,filters,size,columns,explicit:["f","q","size","cols"].some(key=>params.has(key))};
  }
  function roundNumber(label) {
    return label.normalize("NFKC").match(/^(?:おねがい(?:アイプリ)?\s*)?([1-9]\d*)\s*(?:弾|だん)$/u)?.[1];
  }
  const fieldCodes = Object.freeze({
    series: "s", type: "t", rarity: "r", category: "c", brand: "b",
    character: "ch", variant: "v", songs: "m", group: "g", "primagi-verse-compat": "p",
  });
  const fieldsByCode = new Map(Object.entries(fieldCodes).map(([key, code]) => [code, key]));
  const unknown = () => Error("URLの絞り込み条件を特定できませんでした。指定されたURLを確認してください。");
  // Keep a previous label here when renaming a catalog option, within its original scope and field.
  // Entries use [scope, field, previousLabel, currentLabel]. Keep older entries pointing to the current label.
  const renamedChoices = [];

  function readableCode(type, key, value) {
    if (key === "rarity") {
      const star = value.match(/^☆([１-４])$/u);
      if (star) return "r" + star[1].normalize("NFKC");
    }
    if (type === "onegai") {
      if (key === "character" && value === "フォーチュ") return "fortune";
      if (key === "series") {
        const bracketed = value.match(/^【(おねがいアイプリ\s*[1-9]\d*\s*(?:だん|弾))】$/u);
        const round = roundNumber(bracketed?.[1] || value);
        if (round && round.length <= 6) return round;
        const gumi = value.match(/^アイプリカード♪コレクショングミ Vol\.([1-9]\d{0,5})$/u);
        if (gumi) return "gumi" + gumi[1];
      }
    }
    return "";
  }

  // The namespace and exact string are part of the format. Do not normalize or reorder them.
  async function digest(parts) {
    const data = new TextEncoder().encode(JSON.stringify(parts));
    const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", data));
    return Array.from(bytes.subarray(0, 12), byte => byte.toString(16).padStart(2, "0")).join("");
  }

  function addCode(index, code, value) {
    if (index.has(code) && index.get(code) !== value) index.set(code, null);
    else index.set(code, value);
  }

  const automaticCode = (type, key, value) =>
    digest(["browse-value-1", type, key, value]).then(hash => "x" + hash);

  async function choiceIndex(type, key, choices, needAutomatic) {
    const index = new Map();
    const entries = [...new Set(choices)].filter(value => typeof value === "string" && value)
      .map(value => [value, value]);
    const current = new Set(entries.map(([value]) => value));
    for (const [scope, field, oldLabel, newLabel] of renamedChoices) {
      if (scope === type && field === key && current.has(newLabel)) entries.push([oldLabel, newLabel]);
    }
    for (const [label, value] of entries) {
      const readable = readableCode(type, key, label);
      if (readable) addCode(index, readable, value);
    }
    if (needAutomatic) {
      await Promise.all(entries.map(async ([label, value]) => {
        addCode(index, await automaticCode(type, key, label), value);
      }));
    }
    return index;
  }

  const archiveCode = key => digest(["browse-field-1", key]).then(hash => "a" + hash);

  async function resolveShort(preset, allowed, choices) {
    if (!Object.keys(preset.codes).length) return preset.filters;
    const filters = Object.assign(Object.create(null), preset.filters);
    const archiveFields = new Map();
    if (Object.keys(preset.codes).some(code => code.startsWith("a"))) {
      await Promise.all([...allowed].filter(key => key.startsWith("archive:")).map(async key => {
        addCode(archiveFields, await archiveCode(key), key);
      }));
    }
    await Promise.all(Object.entries(preset.codes).map(async ([code, tokens]) => {
      const key = fieldsByCode.get(code) || archiveFields.get(code);
      if (!key || !allowed.has(key) || Object.hasOwn(filters, key)) throw unknown();
      const index = await choiceIndex(preset.type, key, choices(key), tokens.some(token => token.startsWith("x")));
      const values = tokens.map(token => index.get(token));
      if (values.some(value => !value)) throw unknown();
      filters[key] = values;
    }));
    return cleanFilters(filters);
  }

  function parseShort(hash) {
    if (hash.length > 24000) throw Error("URLが長すぎます。");
    const [type, ...segments] = (hash.slice(1) || "aikatsu").split("/");
    if (!Object.hasOwn(labels, type)) throw Error("指定されたシリーズを確認してください。");
    const params = new URLSearchParams({type});
    const filters = Object.create(null);
    const codes = Object.create(null);
    let round;
    for (const segment of segments) {
      if (type === "onegai" && /^[1-9]\d{0,5}$/.test(segment) && !round) {
        round = segment;
        continue;
      }
      const gummy = type === "onegai" && segment.match(/^gummy([1-9]\d*)$/);
      if (gummy) {
        (filters.series ||= []).push("アイプリカード♪コレクショングミ Vol." + gummy[1]);
        continue;
      }
      if (/^r[1-4]$/.test(segment)) {
        (codes.r ||= []).push(segment);
        continue;
      }
      const star = segment.match(/^rarity([1-4])$/);
      if (star) {
        (filters.rarity ||= []).push("☆" + String.fromCharCode(0xff10 + Number(star[1])));
        continue;
      }
      const separator = segment.indexOf("=");
      if (separator < 1) throw Error("URLの絞り込み条件を確認してください。");
      const encodedKey = segment.slice(0, separator);
      if (fieldsByCode.has(encodedKey) || /^a[0-9a-f]{24}$/.test(encodedKey)) {
        const token = segment.slice(separator + 1);
        if (!/^(?:x[0-9a-f]{24}|[a-z][a-z0-9]{0,11}|[1-9][0-9]{0,5})$/.test(token)) throw unknown();
        (codes[encodedKey] ||= []).push(token);
        continue;
      }
      const key = decodeURIComponent(encodedKey);
      const value = decodeURIComponent(segment.slice(separator + 1));
      if (["q","size","cols"].includes(key)) {
        if (params.has(key)) throw Error("URLの表示設定を確認してください。");
        params.set(key, value);
      } else {
        (filters[key] ||= []).push(value);
      }
    }
    if (Object.keys(codes).length > 24 || Object.values(codes).some(tokens => tokens.length > 32)) throw unknown();
    if (round && (filters.series || codes.s)) throw Error("弾数の指定が重複しています。");
    params.set("f", JSON.stringify(cleanFilters(filters)));
    return {...parse(params), round, codes};
  }
  async function build(base, state, choices = new Map()) {
    const url = new URL(base);
    if (url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost","127.0.0.1"].includes(url.hostname))) throw Error("一般サイトのURLを確認してください。");
    if (url.username || url.password) throw Error("一般サイトのURLを確認してください。");
    if (!Object.hasOwn(labels, state.type)) throw Error("指定されたシリーズを確認してください。");
    const filters = cleanFilters(state.filters || {});
    const segments = [state.type];
    const entries = Object.entries(filters);
    const archiveFields = new Map();
    if (entries.some(([key]) => key.startsWith("archive:"))) {
      await Promise.all([...choices.keys()].filter(key => key.startsWith("archive:")).map(async key => {
        addCode(archiveFields, await archiveCode(key), key);
      }));
    }
    const encoded = await Promise.all(entries.map(async ([key, values]) => {
      const code = fieldCodes[key] || await archiveCode(key);
      if (key.startsWith("archive:") && archiveFields.get(code) !== key) throw unknown();
      const available = choices.get(key) || [];
      if (values.some(value => !available.includes(value))) throw unknown();
      const aliases = await choiceIndex(state.type, key, available, false);
      const readable = values.map(value => readableCode(state.type, key, value));
      const needsAutomatic = values.some((value, i) => !readable[i] || aliases.get(readable[i]) !== value);
      const index = needsAutomatic ? await choiceIndex(state.type, key, available, true) : aliases;
      return Promise.all(values.map(async (value, i) => {
        const alias = readable[i];
        const token = alias && index.get(alias) === value ? alias : await automaticCode(state.type, key, value);
        if (index.get(token) !== value) throw unknown();
        return key === "rarity" && /^r[1-4]$/.test(token) ? token : code + "=" + token;
      }));
    }));
    segments.push(...encoded.flat());
    if (state.q) segments.push("q=" + encodeURIComponent(state.q));
    if (state.size && String(state.size) !== "20") segments.push("size=" + encodeURIComponent(state.size));
    if (state.columns && String(state.columns) !== "3") segments.push("cols=" + encodeURIComponent(state.columns));
    url.pathname = url.pathname.replace(/(?:\/index\.html|\/)?$/, "/") + "view/";
    url.search = "";
    url.hash = segments.join("/");
    parseShort(url.hash);
    if (url.href.length > 24000) throw Error("URLが長すぎます。選択項目を減らしてください。");
    return url.href;
  }
  window.CARD_BROWSE_LINKS = Object.freeze({labels,cleanFilters,parse,parseShort,roundNumber,resolveShort,build});
})();

/* Admin-owned form: filters are configured here; the generated link opens the public browse page. */
window.ADMIN_WORKFLOW.mount(host => {
  "use strict";
  const anchor = document.getElementById("guest-browse-controls")?.closest("article");
  if (!anchor) return;
  const root = document.createElement("article");
  root.className = "usage-panel browse-url-builder";
  root.id = "admin-browse-url-builder";
  root.innerHTML = `<h2>閲覧専用URLを発行</h2>
    <p class="muted">シリーズ・検索語・絞り込み条件を設定できます。発行したURLは「ログインせずに利用」のページを開きます。</p>
    <form><div class="browse-builder-settings"><label>表示するシリーズ<select data-scope></select></label>
    <label>フリーワード<input data-query maxlength="500" placeholder="カード名・番号など"></label>
    <label>表示件数<select data-size><option value="20">20件</option><option value="50">50件</option><option value="100">100件</option><option value="all">すべて</option></select></label>
    <label>スマホの列数<select data-columns><option value="3">3列</option><option value="2">2列</option></select></label></div>
    <button type="button" data-load>絞り込み項目を読み込む</button>
    <p class="muted">各項目は複数選択できます。未選択の項目は「すべて」です。</p>
    <div class="browse-builder-fields" data-fields></div>
    <div class="browse-builder-actions"><button type="submit" class="primary" data-issue>この条件でURLを発行</button><button type="button" data-clear>条件を解除</button></div></form>
    <label>発行した閲覧専用URL<textarea data-url rows="3" readonly placeholder="発行するとここに表示されます"></textarea></label>
    <div class="browse-builder-actions"><button type="button" data-copy disabled>URLをコピー</button><a data-open target="_blank" rel="noopener noreferrer" hidden>発行したページを確認</a></div>
    <p data-status role="status"></p><p class="muted">このURLは公開データの初期表示条件を指定します。閲覧者は条件を変更できます。閲覧停止設定・カードの公開設定は引き続き適用されます。</p>`;
  anchor.after(root);
  const style=document.createElement("style");
  style.textContent=`#admin-browse-url-builder .browse-builder-settings,#admin-browse-url-builder .browse-builder-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:14px 0}#admin-browse-url-builder label{display:grid;gap:6px;min-width:0}#admin-browse-url-builder input,#admin-browse-url-builder select,#admin-browse-url-builder textarea{width:100%;max-width:100%;box-sizing:border-box}#admin-browse-url-builder select[multiple]{min-height:112px}#admin-browse-url-builder .browse-builder-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:14px 0}#admin-browse-url-builder textarea{font-size:12px;overflow-wrap:anywhere}@media(max-width:600px){#admin-browse-url-builder .browse-builder-settings,#admin-browse-url-builder .browse-builder-fields{grid-template-columns:minmax(0,1fr)}}`;
  document.head.append(style);
  const $=selector=>root.querySelector(selector),api=window.CARD_BROWSE_LINKS;
  const publicClient=window.supabase.createClient(host.config.supabaseUrl,host.config.supabaseKey,{
    auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:"card-admin-browse-public-catalog"},
  });
  const cache=new Map(); let sequence=0,issueRevision=0,loadedScope="",loading=false,controller=null;
  for (const [key,label] of Object.entries(api.labels)) {
    const option=document.createElement("option");option.value=key;option.textContent=label;$("[data-scope]").append(option);
  }
  const values=value=>Array.isArray(value)?value:value?[value]:[];
  const fieldSchema=(scope,items)=>scope.startsWith("all-")?
    [["series",scope==="all-academy"?"収録区分":"弾数"],...[...new Set(items.flatMap(c=>Object.keys(c.details||{})))].filter(key=>!["だん数","カード名","カードナンバー","カードNo."].includes(key)).map(key=>["archive:"+key,key])]:
    scope.startsWith("verse-")?[["series",scope==="verse-primagi"?"章":"弾数"],["group",scope==="verse-primagi"?"入手方法":"ガチャ・キャンペーン"],...(scope==="verse-primagi"?[["primagi-verse-compat","アイプリバース対応"]]:[])]:
    scope==="aikatsu"?[["series","弾数"],["type","タイプ"],["rarity","レアリティ"],["category","カテゴリ"],["brand","ブランド"],["character","キャラクター"],["variant","カードの種類"]]:
    [["series","弾数"],["character","キャラクター"],["rarity","レアリティ"],["songs","遊べる曲"]];
  function songValue(value) {
    let song=String(value||"").trim();const personal=song.match(/^(.+?のひみつマイソング♪)/u);if(personal)return personal[1];
    song=song.replace(/(?:～|〜)まんかい\s*ver\.?[～〜]?/giu,"");
    while(/[（(][^()（）]*[）)]\s*$/u.test(song))song=song.replace(/\s*[（(][^()（）]*[）)]\s*$/u,"");
    return song.replace(/^わいるど[☆★]?すたー/u,"わいるどすたー").trim();
  }
  function rarity(card) {
    const code=String(card.code||"").toUpperCase();
    if(card.game==="aipri") {
      if(/^OP-?132$/.test(code.normalize("NFKC").trim()))return "SP";
      if(code.endsWith("P"))return "パラレル";
      if(/^(?:AP(?:R)?\d+|OA\d+)M-\d+/.test(code))return "ミラクル";
    }
    const raw=String(card.rarity||"記載なし").normalize("NFKC").trim();
    const n=/^[★☆]{1,4}$/.test(raw)?raw.length:raw.match(/^[★☆]\s*([1-4])$/)?.[1];
    return n?"☆"+String.fromCharCode(0xff10+Number(n)):card.rarity||"記載なし";
  }
  function fieldValues(card,key,scope) {
    if(key.startsWith("archive:"))return values(card.details?.[key.slice(8)]).length?values(card.details[key.slice(8)]):["未取得"];
    if(key==="series")return scope.startsWith("verse-")?values(card.appearances).map(a=>a.series):values(card.series);
    if(key==="group")return values(card.appearances).map(a=>a.group);
    if(key==="rarity")return [rarity(card)];
    if(key==="songs")return values(card.songs).map(songValue);
    return values(card[key]);
  }
  function dirty() { issueRevision++;$("[data-url]").value="";$("[data-copy]").disabled=true;$("[data-open]").hidden=true;$("[data-open]").removeAttribute("href"); }
  function publicBase() { return new URL(host.config.publicSiteUrl||window.APP_CONFIG.publicSiteUrl); }
  async function source(scope,signal) {
    const stored=cache.get(scope);if(stored&&Date.now()-stored.time<300000)return stored.rows;
    let rows;
    if(scope.startsWith("all-")) {
      const url=new URL("assets/aikatsu-all/"+scope.slice(4)+".json?v=20261030-all-assets-v2",publicBase());
      const response=await fetch(url,{credentials:"omit",cache:"force-cache",signal});if(!response.ok)throw Error("カード情報を取得できませんでした。");
      const data=await response.json();if(data.system!==scope.slice(4)||!Array.isArray(data.cards))throw Error("カード情報の形式を確認できません。");
      rows=data.cards.map(c=>({...c,game:"aikatsu",rarity:values(c.details?.["レアリティ"]).join(" ／ ")}));
    } else if(scope.startsWith("verse-")) {
      let query=publicClient.rpc("card_verse_catalog_family_cached",{p_family:scope.slice(6),p_version:null});
      if(typeof query.abortSignal==="function")query=query.abortSignal(signal);
      const result=await query;if(result.error)throw result.error;
      if(!Array.isArray(result.data?.coordinates))throw Error("コーデ情報の形式を確認できません。");
      rows=result.data.coordinates.filter(c=>c.family===scope.slice(6));
    } else {
      const catalog=await window.PUBLIC_CATALOG_CACHE.load(host.client());
      const patches=new Map(catalog.overrides.map(row=>[row.card_id,row.patch]));
      rows=catalog.cards.map(c=>({...c,...(patches.get(c.id)||{})})).filter(c=>scope==="aikatsu"?c.game==="aikatsu":c.game==="aipri"&&[scope,scope==="onegai"?"おねがい":"ひみつ"].includes(c.family));
    }
    return rows;
  }
  async function loadFields() {
    if(!host.authorized()||loading)return;
    const ticket=++sequence,scope=$("[data-scope]").value,current=window.ADMIN_WORKFLOW.checkpoint(host);
    controller?.abort();controller=new AbortController();const ownController=controller;
    const timer=setTimeout(()=>ownController.abort(),15000);loading=true;$("[data-load]").disabled=true;loadedScope="";dirty();$("[data-fields]").replaceChildren();$("[data-status]").textContent="絞り込み項目を読み込み中…";
    try {
      const rows=await source(scope,ownController.signal);
      if(ticket!==sequence||!current()||ownController.signal.aborted)return;
      cache.set(scope,{rows,time:Date.now()});
      for(const [key,caption] of fieldSchema(scope,rows)) {
        const choices=key==="primagi-verse-compat"?["対応コーデ（全パーツ）","一部パーツのみ対応","公式一覧に掲載なし・未確認"]:
          [...new Set(rows.flatMap(c=>fieldValues(c,key,scope)).filter(v=>typeof v==="string"&&v))].sort((a,b)=>b.localeCompare(a,"ja",{numeric:true}));
        const label=document.createElement("label");label.append(document.createTextNode(caption));const select=document.createElement("select");select.multiple=true;select.size=4;select.dataset.browseFilter=key;
        for(const value of choices){const option=document.createElement("option");option.value=option.textContent=value;select.append(option)}
        label.append(select);$("[data-fields]").append(label);
      }
      loadedScope=scope;$("[data-status]").textContent="条件を選んで「この条件でURLを発行」を押してください。";
    } catch(error) {if(ticket===sequence&&current()&&!ownController.signal.aborted)$("[data-status]").textContent=host.errorText(error);else if(ticket===sequence&&current())$("[data-status]").textContent="読み込みを中断しました。もう一度お試しください。";}
    finally {clearTimeout(timer);if(ticket===sequence){loading=false;$("[data-load]").disabled=false;}}
  }
  $("[data-load]").onclick=loadFields;
  $("[data-scope]").onchange=()=>{controller?.abort();sequence++;loadedScope="";loading=false;$("[data-load]").disabled=false;dirty();$("[data-fields]").replaceChildren();$("[data-status]").textContent="絞り込みを使う場合は項目を読み込んでください。";};
  root.querySelector("form").addEventListener("change",dirty);$("[data-query]").oninput=dirty;
  root.querySelector("form").onsubmit=async event=>{
    event.preventDefault();if(!host.authorized()||loading)return;
    dirty();
    const revision=issueRevision,current=window.ADMIN_WORKFLOW.checkpoint(host);
    try {
      const filters=Object.create(null);for(const select of root.querySelectorAll("[data-browse-filter]")){const chosen=[...select.selectedOptions].map(option=>option.value);if(chosen.length)filters[select.dataset.browseFilter]=chosen;}
      const scope=$("[data-scope]").value;if(Object.keys(filters).length&&loadedScope!==scope)throw Error("絞り込み項目を読み込んでください。");
      const choices=new Map([...root.querySelectorAll("[data-browse-filter]")].map(select=>[
        select.dataset.browseFilter,[...select.options].map(option=>option.value),
      ]));
      const url=await api.build(publicBase().href,{type:scope,q:$("[data-query]").value.trim(),filters,size:$("[data-size]").value,columns:$("[data-columns]").value},choices);
      if(revision!==issueRevision||!current())return;
      $("[data-url]").value=url;$("[data-copy]").disabled=false;$("[data-open]").href=url;$("[data-open]").hidden=false;$("[data-status]").textContent="閲覧専用URLを発行しました。";
    }catch(error){if(revision===issueRevision&&current())$("[data-status]").textContent=error.message||"条件を確認してください。";}
  };
  $("[data-clear]").onclick=()=>{for(const option of root.querySelectorAll("[data-browse-filter] option"))option.selected=false;$("[data-query]").value="";dirty();};
  $("[data-copy]").onclick=async()=>{if(!host.authorized()||!$("[data-url]").value)return;try{await navigator.clipboard.writeText($("[data-url]").value);$("[data-status]").textContent="URLをコピーしました。";}catch{$("[data-url]").focus();$("[data-url]").select();$("[data-status]").textContent="URLを選択しました。コピーしてください。";}};
  document.addEventListener("admin-session-reset",()=>{controller?.abort();sequence++;cache.clear();loadedScope="";loading=false;$("[data-load]").disabled=false;root.querySelector("form").reset();$("[data-fields]").replaceChildren();$("[data-status]").textContent="";dirty();});
});

