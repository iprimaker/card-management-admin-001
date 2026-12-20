/* Global signup cooldown panel, operations DB only. */
window.ADMIN_WORKFLOW.mount(host=>{
  "use strict";
  const root=document.getElementById("signup-cooldown-admin");if(!root)return;
  const $=s=>root.querySelector(s),settings=$("[data-settings]"),release=$("[data-release-form]");
  const fields=[...settings.querySelectorAll("input")];
  let busy=false,dirty=false,loaded=false,modes=null,armed=false,revision=0;
  const text=(s,v)=>$(s).textContent=String(v);
  const checkpoint=()=>{const current=revision,user=host.user(),gen=host.generation();return ()=>host.authorized()&&revision===current&&host.user()===user&&host.generation()===gen;};
  const uuid=v=>typeof v==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(v);
  const format=v=>{const d=new Date(v);return v&&Number.isFinite(d.getTime())?new Intl.DateTimeFormat("ja-JP",{dateStyle:"short",timeStyle:"short",timeZone:"Asia/Tokyo"}).format(d):"—";};
  function buttons(){
    const ok=loaded&&!busy&&host.authorized();
    fields.forEach(f=>f.disabled=!ok);
    $("[data-save]").disabled=!ok;
    release.elements.receipt.disabled=!ok;
    $("[data-release]").disabled=!ok;
    $("[data-enable]").disabled=!ok||!armed||modes?.main!==false||modes?.A!==false;
    $("[data-disable]").disabled=!ok||(modes?.main===false&&modes?.A===false);
    $("[data-refresh]").disabled=busy||!host.authorized();
  }
  async function rpc(name,args={}){
    const {data,error}=await host.client().rpc(name,args);if(error)throw Error("管理情報を取得・更新できませんでした。");return data;
  }
  async function modeCall(action,enabled,signal){
    const token=host.session()?.access_token;if(!token)throw Error("再ログインしてください。");
    const timer=new AbortController(),id=setTimeout(()=>timer.abort(),45000);
    try{
      const res=await fetch("https://dwhlljqfredkiijrimwe.supabase.co/functions/v1/signup-cooldown-admin-v1",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({action,...(action==="set"?{enabled}:{})}),cache:"no-store",signal:timer.signal});
      if(!res.ok)throw Error("稼働状態を確認できませんでした。再取得してください。");return await res.json();
    }finally{clearTimeout(id);}
  }
  function showModes(value){
    modes=value?.modes||null;armed=value?.enable_allowed===true;
    const label=x=>x===true?"有効":x===false?"無効":"未確認";
    text("[data-mode-state]","メイン："+label(modes?.main)+" ／ DB A："+label(modes?.A)+(modes?.main!==modes?.A?"（不一致：受付再開禁止）":"")+(armed?"":" ／ 新規有効化は未承認"));
  }
  function draw(data){
    if(!data||!Array.isArray(data.records)||!Number.isInteger(data.days))throw Error("管理情報の形式が一致しません。");
    if(!dirty){settings.elements.days.value=data.days;settings.elements.ip.value=data.ip_hour_limit;settings.elements.global.value=data.global_hour_limit;}
    for(const [key,v] of Object.entries({blocked:data.blocked_today,network:data.network_limited_today,active:data.active_confirmed,pending:data.pending}))text("[data-"+key+"]",Number.isFinite(Number(v))?Number(v).toLocaleString("ja-JP"):"—");
    const list=$("[data-history]");list.replaceChildren();
    for(const r of data.records){
      if(!uuid(r.receipt)||!["main","A"].includes(r.shard))continue;
      const row=document.createElement("div"),label=document.createElement("strong"),meta=document.createElement("span"),receipt=document.createElement("span");
      label.textContent=(r.shard==="A"?"DB A":"メイン")+"　"+(r.state==="confirmed"?"確認済み":"結果未照合");
      meta.textContent=(r.state==="confirmed"?"制限終了：":"予約期限：")+format(r.until_at);
      receipt.textContent=r.receipt;row.append(label,meta,receipt);
      if(r.state==="confirmed"){const button=document.createElement("button");button.type="button";button.textContent="照会番号を入力";button.onclick=()=>{if(host.authorized()){release.elements.receipt.value=r.receipt;release.elements.receipt.focus();}};row.append(button);}
      list.append(row);
    }
    if(!list.childNodes.length)list.textContent="記録がありません。";
  }
  async function load(){
    if(busy||!host.authorized())return;
    busy=true;buttons();const valid=checkpoint();text("[data-status]","確認中…");
    try{
      const data=await rpc("card_signup_cooldown_admin_snapshot_v1");if(!valid())return;
      draw(data);loaded=true;
      try{const observation=await rpc("card_signup_cooldown_observe_summary_v1");if(!valid())return;for(const k of ["observed","repeated"])text("[data-"+k+"]",Number.isFinite(Number(observation?.[k]))?Number(observation[k]).toLocaleString("ja-JP"):"—");}
      catch{if(valid())for(const k of ["observed","repeated"])text("[data-"+k+"]","—");}

      try{const status=await modeCall("state");if(!valid())return;showModes(status);const refreshed=await rpc("card_signup_cooldown_admin_snapshot_v1");if(!valid())return;draw(refreshed);text("[data-status]",status.reconciled===false?"一部の申込結果は未照合です。再取得してください。":"");}
      catch{if(valid()){showModes(null);text("[data-status]","設定情報は取得済みですが、両DBの稼働状態は未確認です。");}}
    }catch(e){if(valid()){loaded=false;showModes(null);text("[data-status]",e.message);}}
    finally{if(valid()){busy=false;buttons();}}
  }
  async function action(fn,message){
    if(busy||!loaded||!host.authorized())return;
    busy=true;buttons();const valid=checkpoint();text("[data-status]","処理中…");
    try{await fn(valid);if(valid())text("[data-status]",message);}
    catch(e){if(valid())text("[data-status]",e.message||"処理結果を確認できませんでした。");}
    finally{if(valid()){busy=false;buttons();}}
  }
  settings.addEventListener("input",()=>{dirty=true;});
  settings.onsubmit=e=>{e.preventDefault();if(!settings.reportValidity()||!confirm("制限期間・申込上限を変更します。期間変更の事前周知は完了していますか？"))return;const args={p_days:Number(settings.elements.days.value),p_ip:Number(settings.elements.ip.value),p_global:Number(settings.elements.global.value)};void action(async valid=>{await rpc("card_signup_cooldown_admin_save_v1",args);if(!valid())return;dirty=false;const refreshed=await rpc("card_signup_cooldown_admin_snapshot_v1");if(valid())draw(refreshed);},"設定を保存しました。");};
  release.onsubmit=e=>{e.preventDefault();const receipt=release.elements.receipt.value.trim().toLowerCase();if(!uuid(receipt)){text("[data-status]","照会番号を確認してください。");return;}if(!confirm("この確認済みの登録制限を解除しますか？"))return;void action(async valid=>{if(await rpc("card_signup_cooldown_admin_release_v1",{p_receipt:receipt})!==true)throw Error("解除できません。確認済みの制限であることを確認してください。");if(valid()){release.reset();const data=await rpc("card_signup_cooldown_admin_snapshot_v1");if(valid())draw(data);}},"個別制限を解除しました。");};
  const set=enabled=>{if(!confirm(enabled?"両DBの通常登録・招待受付が停止し、予約が解消済みの場合のみ有効化します。続行しますか？":"両DBの連続登録制限を無効にしますか？"))return;void action(async valid=>{let value;try{value=await modeCall("set",enabled);}catch(e){if(valid())showModes(null);throw e;}if(!valid())return;showModes(value);if(value.confirmed!==true)throw Error("両DBの状態が一致していません。受付を再開せず再確認してください。");},"両DBの設定を確認しました。");};
  $("[data-enable]").onclick=()=>set(true);$("[data-disable]").onclick=()=>set(false);$("[data-refresh]").onclick=()=>{if(dirty&&!confirm("未保存の設定を破棄しますか？"))return;dirty=false;void load();};
  window.ADMIN_WORKFLOW.protect("operations",()=>dirty,()=>busy,()=>{dirty=false;});
  document.addEventListener("admin-page-changed",e=>{if(e.detail.page==="operations"&&!loaded)void load();});
  document.addEventListener("admin-session-reset",()=>{revision++;busy=dirty=loaded=armed=false;modes=null;settings.reset();release.reset();$("[data-history]").replaceChildren();for(const k of ["blocked","network","active","pending","observed","repeated"])text("[data-"+k+"]","—");text("[data-status]","");text("[data-mode-state]","状態未確認");buttons();});
  buttons();if(!document.getElementById("admin-operations").hidden&&host.authorized())void load();
});
