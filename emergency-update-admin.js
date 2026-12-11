(() => {
 'use strict';
 let panel,owner='',epoch=0,loaded=false,working=false,dirty=false,snapshot=null;
 const host=()=>window.CARD_VISIBILITY_ADMIN_HOST;
 const identity=()=>host()?.authorized()?String(host().user())+':'+host().generation():'';
 const valid=()=>!!identity();
 const build=v=>/^v[0-9]{1,5}r[0-9]{1,5}$/.test(v||'');
 const older=(a,b)=>{const x=a.match(/\d+/g).map(Number),y=b.match(/\d+/g).map(Number);return x[0]<y[0]||x[0]===y[0]&&x[1]<y[1];};
 const el=id=>panel.querySelector('[data-emergency-'+id+']');
 function message(text){el('status').textContent=text;}
 function controls(){if(!panel)return;for(const input of panel.querySelectorAll('input,button'))input.disabled=!valid()||working||!loaded&&input.type==='submit';}
 async function rpc(name,args={}){const generation=identity(),client=host()?.client();if(!generation||client?.supabaseUrl!=='https://dwhlljqfredkiijrimwe.supabase.co')throw Error('管理者として二段階認証を完了してください');const r=await client.rpc(name,args);if(identity()!==generation)throw Error('ログイン状態が変わりました');if(r.error)throw r.error;return r.data;}
 function paint(data){snapshot=data;el('enabled').checked=data.enabled===true;el('build').value=data.min_build;message(data.enabled?'有効：'+data.min_build+' 未満を自動更新します。':'無効：通常の更新通知のみ表示します。');dirty=false;}
 async function published(){const u=new URL('../card-management/build.json',location.href);u.searchParams.set('_check',Date.now());const r=await fetch(u,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error('公開バージョンを確認できませんでした');const data=await r.json();if(!build(data.build))throw Error('公開バージョンが不正です');return data.build;}
 async function load(){if(document.hidden||dirty||!valid()||working)return;const ticket=epoch;working=true;controls();try{const data=await rpc('card_emergency_update_status');if(ticket!==epoch)return;paint(data);loaded=true;}catch(e){if(ticket===epoch)message(e.message||'設定を取得できませんでした');}finally{if(ticket===epoch){working=false;controls();}}}
 function mount(){const grid=document.querySelector('#admin-operations .operations-grid');if(!grid)return;panel=document.createElement('article');panel.className='usage-panel';panel.innerHTML='<h2>緊急アップデート</h2><p class="muted">緊急時のみ、指定バージョン未満の一般サイトを自動で再読み込みします。全登録者DB・ログイン前の画面が対象です。</p><form><label class="registration-toggle"><input type="checkbox" data-emergency-enabled>緊急アップデートを有効にする</label><label>最低利用バージョン<input data-emergency-build type="text" placeholder="v181r93" pattern="v[0-9]{1,5}r[0-9]{1,5}" required maxlength="13" autocomplete="off"></label><button type="button" data-emergency-latest>公開中の版を指定</button><p class="muted">保存・入力中やオフラインでは待機します。この機能に対応していない旧版には自動適用できません。</p><p data-emergency-status role="status" aria-live="polite">管理者として二段階認証を完了してください。</p><button type="submit">設定を保存</button><button type="button" data-emergency-refresh>再取得</button></form>';grid.prepend(panel);
 panel.querySelector('form').oninput=()=>{dirty=true;};
 el('refresh').onclick=()=>{if(dirty){message('未保存の入力があります。ページを開き直すと保存済みの設定を取得できます。');return;}void load();};
 el('latest').onclick=async()=>{if(!valid()||working)return;const ticket=epoch;working=true;controls();try{const latest=await published();if(ticket===epoch){el('build').value=latest;dirty=true;message('公開中：'+latest+'。「設定を保存」で反映します。');}}catch(e){if(ticket===epoch)message(e.message);}finally{if(ticket===epoch){working=false;controls();}}};
 panel.querySelector('form').onsubmit=async e=>{e.preventDefault();if(!valid()||working||!loaded)return;const ticket=epoch,enabled=el('enabled').checked,minimum=el('build').value.trim();if(!build(minimum)){message('v181r93 の形式で入力してください。');return;}working=true;controls();try{if(enabled){const latest=await published();if(older(latest,minimum))throw Error('まだ公開されていないバージョンは指定できません。');}if(ticket!==epoch)return;const data=await rpc('card_emergency_update_save',{p_enabled:enabled,p_min_build:minimum,p_revision:snapshot.revision});if(ticket===epoch)paint(data);}catch(e){if(ticket===epoch)message(e.message||'保存できませんでした。再取得して確認してください。');}finally{if(ticket===epoch){working=false;controls();}}};controls();}
 function reset(){epoch++;working=false;loaded=false;dirty=false;snapshot=null;if(panel){panel.querySelector('form').reset();message('管理者として二段階認証を完了してください。');controls();}}
 function tick(){if(!panel)mount();if(!panel)return;const next=identity();if(next!==owner){owner=next;reset();if(next)void load();}else if(next&&!loaded)void load();controls();}
 document.addEventListener('admin-session-reset',()=>{owner='';reset();});
 document.addEventListener('admin-host-ready',tick);document.addEventListener('DOMContentLoaded',tick,{once:true});
 document.addEventListener('admin-page-changed',e=>{if(e.detail.page==='operations'&&valid()&&!dirty)void load();});
 document.addEventListener('admin-page-before-change', event => {
  if (document.getElementById('admin-operations').hidden || event.detail.page === 'operations') return;
  if (working) event.preventDefault();
  if (event.detail.page === '__database_switch__' && dirty && !event.defaultPrevented &&
      !confirm('緊急アップデートに未保存の変更があります。変更を破棄しますか？')) event.preventDefault();
 });
 window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
 document.addEventListener('admin-auth-changed',tick);
 window.CARD_PAGE_LIFECYCLE.watch(()=>{tick();if(panel&&valid()&&!dirty&&!document.getElementById('admin-operations').hidden)void load();});
})();

