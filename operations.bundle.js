switch (document.currentScript.dataset.operation) {
  case "setup":
/* ===== operations-setup.js ===== */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const message = text => { $("message").textContent = text; };
  if (!window.supabase?.createClient) {
    message("認証の読み込みに失敗しました。admin/vendor/supabase.jsの配置を確認してください。");
    return;
  }
  const db = window.supabase.createClient(
    "https://dwhlljqfredkiijrimwe.supabase.co",
    "sb_publishable_DI0p9r9UnHDZXryphpWCxg_ZhO8Bc8u",
    { auth: {
      storageKey: "card-album-admin-auth:dwhlljqfredkiijrimwe",
      persistSession: true, autoRefreshToken: true, detectSessionInUrl: false,
    } },
  );
  let busy = false, generation = 0, factorId = null, owner = null;
  function setBusy(value) {
    busy = value;
    document.querySelectorAll("button,input,select").forEach(node => { node.disabled = value; });
  }
  function clearSecret() {
    $("mfa-qr").removeAttribute("src");
    $("mfa-secret").value = "";
    $("enrollment").hidden = true;
    $("code").value = "";
  }
  function clearPanels() {
    owner = factorId = null;
    clearSecret();
    $("report").value = "";
    $("mfa-panel").hidden = $("result-panel").hidden = $("logout").hidden = true;
    $("login-panel").hidden = false;
  }
  async function ready(current) {
    const result = await db.rpc("card_ops_admin_runtime_status_v147");
    if (result.error) throw result.error;
    if (current !== generation) return;
    if (result.data?.administrator_verified !== true) throw Error("管理者確認に失敗しました。");
    clearSecret();
    $("mfa-panel").hidden = true;
    $("result-panel").hidden = false;
    $("report").value = JSON.stringify(result.data, null, 2);
    message("新しい運営用DBへの管理者接続を確認できました。");
  }
  async function inspect(session, current) {
    if (!session || current !== generation) return;
    $("logout").hidden = false;
    const identity = await db.rpc("card_admin_mfa_identity");
    if (identity.error) throw identity.error;
    if (identity.data !== true) throw Error("この新DBアカウントには管理者権限がありません。02の権限付与SQLを確認してください。");
    if (current !== generation) return;
    owner = session.user.id;
    $("login-panel").hidden = true;
    $("logout").hidden = false;
    const assurance = await db.auth.mfa.getAuthenticatorAssuranceLevel();
    if (assurance.error) throw assurance.error;
    if (current !== generation) return;
    if (assurance.data.currentLevel === "aal2") return ready(current);
    const factors = await db.auth.mfa.listFactors();
    if (factors.error) throw factors.error;
    if (current !== generation) return;
    const verified = (factors.data.totp || []).filter(f => f.status === "verified");
    $("factor").replaceChildren();
    for (const factor of verified) {
      const option = document.createElement("option");
      option.value = factor.id;
      option.textContent = factor.friendly_name || "認証アプリ";
      $("factor").append(option);
    }
    factorId = verified[0]?.id || null;
    $("factor-label").hidden = verified.length < 2;
    $("mfa-help").textContent = verified.length
      ? "新DBに登録済みの認証アプリで、表示される6桁コードを入力してください。"
      : "新DB用に認証アプリを登録します。この画面で作った未完了の登録があれば作り直します。";
    $("enroll").hidden = verified.length > 0;
    $("mfa-form").hidden = verified.length === 0;
    $("mfa-panel").hidden = false;
    message("二段階認証を完了してください。");
  }
  $("factor").addEventListener("change", () => { factorId = $("factor").value; });
  $("login-form").addEventListener("submit", async event => {
    event.preventDefault();
    if (busy) return;
    const email = $("email").value.trim(), password = $("password").value;
    const current = ++generation;
    setBusy(true); message("ログインを確認中…");
    try {
      const captcha = await window.CARD_CAPTCHA.options("admin", $("login-form").querySelector("button[type=submit]"));
      if (current !== generation) return;
      const result = await db.auth.signInWithPassword({ email, password, options: captcha });
      $("password").value = "";
      if (result.error) throw Error("ログインできませんでした。新DBに作成したアカウント・メール確認・パスワードを確認してください。");
      await inspect(result.data.session, current);
    } catch (error) { if (current === generation) message(error.message || "確認できませんでした。"); }
    finally { if (current === generation) setBusy(false); }
  });
  $("enroll").addEventListener("click", async () => {
    if (busy || !owner) return;
    const current = generation;
    setBusy(true); message("認証アプリの登録を準備中…");
    try {
      const factors = await db.auth.mfa.listFactors();
      if (factors.error) throw factors.error;
      for (const f of factors.data.all || []) {
        if (f.status === "unverified" && f.factor_type === "totp" && f.friendly_name === "カードアルバム運営DB") {
          const removed = await db.auth.mfa.unenroll({ factorId: f.id });
          if (removed.error) throw removed.error;
        }
      }
      const result = await db.auth.mfa.enroll({ factorType: "totp", friendlyName: "カードアルバム運営DB", issuer: "カードアルバム" });
      if (result.error) throw result.error;
      if (current !== generation) return;
      factorId = result.data.id;
      const qr = result.data.totp?.qr_code;
      if (typeof qr !== "string" || !result.data.totp?.secret) throw Error("認証アプリの登録情報を取得できませんでした。");
      $("mfa-qr").src = qr.startsWith("data:image/svg+xml") ? qr : "data:image/svg+xml;charset=utf-8," + encodeURIComponent(qr);
      $("mfa-secret").value = result.data.totp.secret;
      $("enrollment").hidden = $("mfa-form").hidden = false;
      $("enroll").hidden = true;
      message("ご自身の認証アプリでQRコードを読み取り、6桁コードを入力してください。");
    } catch { if (current === generation) message("登録を準備できませんでした。新DBのTOTP設定と接続を確認してください。"); }
    finally { if (current === generation) setBusy(false); }
  });
  $("mfa-form").addEventListener("submit", async event => {
    event.preventDefault();
    if (busy || !owner || !factorId) return;
    const code = $("code").value.normalize("NFKC").trim();
    if (!/^\d{6}$/.test(code)) return message("6桁コードを入力してください。");
    const current = generation;
    setBusy(true); message("二段階認証を確認中…");
    try {
      const challenge = await db.auth.mfa.challenge({ factorId });
      if (challenge.error) throw challenge.error;
      const result = await db.auth.mfa.verify({ factorId, challengeId: challenge.data.id, code });
      $("code").value = "";
      if (result.error) throw result.error;
      await ready(current);
    } catch { if (current === generation) message("確認できませんでした。認証アプリの新しいコードをお試しください。続く場合はログインし直してください。"); }
    finally { if (current === generation) setBusy(false); }
  });
  $("copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("report").value); message("確認結果をコピーしました。"); }
    catch { $("report").select(); message("確認結果を選択しました。端末のコピー操作を使用してください。"); }
  });
  $("logout").addEventListener("click", async () => {
    if (busy) return;
    ++generation; clearPanels(); setBusy(true);
    try { const result = await db.auth.signOut({ scope: "local" }); if (result.error) throw result.error; message("ログアウトしました。"); }
    catch { message("ログアウトの完了を確認できませんでした。接続を確認し、再度ログアウトしてください。"); $("logout").hidden = false; }
    finally { setBusy(false); }
  });
  db.auth.onAuthStateChange(event => {
    if (event === "SIGNED_OUT") {
      ++generation;
      clearPanels();
      setBusy(false);
      message("ログアウトしました。必要に応じてログインしてください。");
    }
  });
  (async () => {
    const current = ++generation;
    setBusy(true);
    try {
      const result = await db.auth.getSession();
      if (result.error) throw result.error;
      if (result.data.session) await inspect(result.data.session, current);
    } catch { message("接続を確認できませんでした。新DBの設定・管理者権限を確認してログインし直してください。"); }
    finally { if (current === generation) setBusy(false); }
  })();
})();
    break;
  case "delta":
/* ===== operations-delta.js ===== */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const url = "https://dwhlljqfredkiijrimwe.supabase.co";
  const key = "sb_publishable_DI0p9r9UnHDZXryphpWCxg_ZhO8Bc8u";
  if (!window.supabase?.createClient) {
    $("message").textContent = "認証を読み込めません。vendor/supabase.jsの配置を確認してください。";
    $("apply").disabled = true;
    return;
  }
  const db = window.supabase.createClient(url, key, {
    auth: {
      storageKey: "card-album-admin-auth:dwhlljqfredkiijrimwe",
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
    },
  });
  let busy = false;
  let epoch = 0;
  $("apply").onclick = async () => {
    if (busy) return;
    const ticket = ++epoch;
    busy = true;
    $("apply").disabled = true;
    $("result-panel").hidden = true;
    $("report").value = "";
    $("message").textContent = "元DBの取得・運営用DBへの反映・内容の照合を行っています…";
    try {
      const session = await db.auth.getSession();
      if (session.error || !session.data?.session) {
        throw Error("運営用DBの管理者でログイン・二段階認証を完了してください。");
      }
      const response = await fetch(url + "/functions/v1/admin-databases", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: key,
          Authorization: "Bearer " + session.data.session.access_token,
        },
        body: JSON.stringify({ action: "common_delta" }),
        signal: AbortSignal.timeout(90000),
        cache: "no-store",
      });
      const result = await response.json().catch(() => null);
      if (ticket !== epoch) return;
      if (!result || typeof result !== "object") throw Error("管理APIの応答を確認できません。");
      $("report").value = JSON.stringify(result, null, 2);
      $("result-panel").hidden = false;
      if (!response.ok || result.success !== true || result.version !== "v153" || result.applied !== true) {
        $("message").textContent = "反映を完了できませんでした。下の確認結果をコピーして送ってください。";
      } else if (!result.verification_complete || !result.source_still_current) {
        $("message").textContent = "反映は完了しましたが、元DBの再確認が必要です。確認結果を送ってください。";
      } else {
        $("message").textContent = result.unchanged
          ? "2テーブルはすでに一致しています。確認結果をコピーして送ってください。"
          : "2テーブルの反映と照合が完了しました。確認結果をコピーして送ってください。";
      }
    } catch (error) {
      if (ticket !== epoch) return;
      $("message").textContent = error?.name === "TimeoutError" || error?.name === "AbortError"
        ? "通信を完了できませんでした。反映済みの場合もあります。同じボタンで再確認できます。"
        : error?.message || "反映を確認できませんでした。";
    } finally {
      if (ticket === epoch) {
        busy = false;
        $("apply").disabled = false;
      }
    }
  };
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText($("report").value);
      $("message").textContent = "確認結果をコピーしました。";
    } catch {
      $("report").select();
      $("message").textContent = "結果を選択しました。端末のコピー操作を使用してください。";
    }
  };
  db.auth.onAuthStateChange((event) => {
    if (event !== "SIGNED_OUT") return;
    ++epoch;
    busy = false;
    $("apply").disabled = false;
    $("report").value = "";
    $("result-panel").hidden = true;
    $("message").textContent = "ログアウトしました。送信済みの反映処理は完了している場合があります。再ログイン後に確認してください。";
  });
})();
    break;
  case "minimal":
/* ===== operations-minimal.js ===== */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const url = "https://dwhlljqfredkiijrimwe.supabase.co";
  const key = "sb_publishable_DI0p9r9UnHDZXryphpWCxg_ZhO8Bc8u";
  if (!window.supabase?.createClient) {
    $("message").textContent = "認証を読み込めません。vendor/supabase.jsの配置を確認してください。";
    $("reload").disabled = true;
    return;
  }
  const db = window.supabase.createClient(url, key, {
    auth: {
      storageKey: "card-album-admin-auth:dwhlljqfredkiijrimwe",
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
    },
  });
  let busy = false;
  let epoch = 0;
  function updateButtons() {
    $("reload").disabled = busy;
    $("database").disabled = busy || !$("database").options.length;
    $("apply").disabled = busy || !$("database").value;
    $("all").disabled = busy || !$("database").options.length;
  }
  async function call(body) {
    const session = await db.auth.getSession();
    if (session.error || !session.data?.session) {
      throw Error("運営用DBの管理者でログイン・二段階認証を完了してください。");
    }
    const response = await fetch(url + "/functions/v1/sync-minimal", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: "Bearer " + session.data.session.access_token,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(110000),
      cache: "no-store",
    });
    const result = await response.json().catch(() => null);
    if (!result || result.version !== "v160") throw Error("最小同期APIの応答を確認できません。");
    return { response, result };
  }
  async function run(action) {
    if (busy) return;
    const ticket = ++epoch;
    const database = $("database").value;
    busy = true;
    updateButtons();
    $("result-panel").hidden = true;
    $("report").value = "";
    $("message").textContent = action === "list"
      ? "接続先を確認しています…" : action === "sync_all" ? "全DBの同期状態を確認しています…" : "選択したDBの同期状態を確認しています…";
    try {
      const { response, result } = await call(action === "sync" ? { action, database } : { action });
      if (ticket !== epoch) return;
      if (action === "list" && response.ok && result.success && Array.isArray(result.databases)) {
        $("database").replaceChildren();
        for (const row of result.databases) {
          const option = document.createElement("option");
          option.value = row.key;
          option.textContent = row.label;
          $("database").append(option);
        }
        if (result.databases.some((row) => row.key === database)) $("database").value = database;
        $("message").textContent = "全DBの同期状態を確認できます。変更がある場合だけ最小データを送信します。";
      } else {
        $("report").value = JSON.stringify(result, null, 2);
        $("result-panel").hidden = false;
        $("message").textContent = result.success === true
          ? "同期状態の確認が完了しました。結果をコピーして送ってください。"
          : "確認が必要です。下の結果をコピーして送ってください。";
      }
    } catch (error) {
      if (ticket !== epoch) return;
      $("message").textContent = ["TimeoutError", "AbortError"].includes(error?.name)
        ? "通信が中断されました。コピー済みの場合もあります。同じDBを再実行して確認できます。"
        : error?.message || "照合を確認できませんでした。";
    } finally {
      if (ticket === epoch) {
        busy = false;
        updateButtons();
      }
    }
  }
  $("reload").onclick = () => run("list");
  $("apply").onclick = () => run("sync");
  $("all").onclick = () => run("sync_all");
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText($("report").value);
      $("message").textContent = "結果をコピーしました。";
    } catch {
      $("report").select();
      $("message").textContent = "結果を選択しました。端末のコピー操作を使用してください。";
    }
  };
  db.auth.onAuthStateChange((event) => {
    if (event !== "SIGNED_OUT") return;
    ++epoch;
    busy = false;
    $("database").replaceChildren();
    $("result-panel").hidden = true;
    $("report").value = "";
    updateButtons();
    $("message").textContent = "ログアウトしました。送信済みのコピーは完了している場合があります。再ログイン後に確認してください。";
  });
  run("list");
})();
    break;
}
