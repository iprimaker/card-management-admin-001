/* Fixed-background renderer. No account records, tokens or network data are embedded. */
(()=>{'use strict';
const source=new URL(document.currentScript.src);let background,ready;function ensureBackground(){if(!ready){background=new Image();background.src=new URL('assets/images/statistics/report-background.png',source).href;ready=background.decode();}return ready;}
const palette=['#e78bb8','#b19adb','#86c3d7','#94cbb2','#e6bd7c','#a4addc','#d492c9','#98b7a5','#cd9f9b','#a4c1c6','#baa5b8'];
const reportNotes=['所持記録を集計した参考値です。','交換・購入・譲渡等や登録状況の偏りを含みます。','実際の排出確率・公式の提供割合ではありません。','対象者・除外条件・集計後の登録状況により変わります。','端数処理により、合計が100％にならない場合があります。'];

window.CARD_STATISTICS_IMAGE=Object.freeze({async draw(canvas,input,options={}){
 await ensureBackground();
 const glyphs=JSON.stringify(input)+reportNotes.join('')+'・いつもご利用ありがとうございますカードアルバム所持記録に基づく集計総合対象アカウント集計カード総枚数集計されたカード種類レアリティ別の所持割合総枚数集計条件対象者全シリーズ合計枚以上除外数え方同じカード複数所持含む調査日注意事項新規登録はこちら日本時間内訳';
 await Promise.all([400,500,700].map(w=>document.fonts.load(`${w} 24px "Zen Maru Gothic"`,glyphs)));
 const result={...input,types:input.kinds,at:input.collected_at,counts:input.rows.map(x=>x.copies),c:{...input.selector,unique:!input.selector.include_duplicates}};
 const ctx=canvas.getContext('2d'),scale=options.scale===2?2:1;
 let page=Math.max(0,options.page||0),pages=1;
 const longest=Math.max(...input.rows.map(x=>x.label.length),0);const capacity=longest>30?3:longest>10?5:9;
 const labels=()=>input.rows.map(x=>x.label),colors=input.rows.map((_,i)=>palette[i%palette.length]);
 const classifications=input.selector.excluded.map(id=>[id,input.excluded_labels?.[id]||id]);
 const qr=qrcode(0,'M');qr.addData('https://iprimaker.github.io/card-management/#signup','Byte');qr.make();
 const fmt=n=>n.toLocaleString('ja-JP');
function text(s,x,y,size=24,color='#594368',weight=400,align='left'){ctx.fillStyle=color;ctx.font=`${weight} ${size}px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif`;ctx.textAlign=align;ctx.fillText(s,x,y);ctx.textAlign='left';}
function fit(s,x,y,width,size=24,min=14,color='#594368',weight=400,align='left'){while(size>min){ctx.font=`${weight} ${size}px "Zen Maru Gothic",sans-serif`;if(ctx.measureText(s).width<=width)break;size--;}text(s,x,y,size,color,weight,align);}
function wrap(s,maxWidth,size){ctx.font=`400 ${size}px "Zen Maru Gothic",sans-serif`;let lines=[],line='';for(const char of s){if(char==='\n'){lines.push(line);line='';continue;}if(ctx.measureText(line+char).width>maxWidth&&line&&!/[。、％）]/.test(char)){lines.push(line);line=char;}else line+=char;}if(line)lines.push(line);return lines;}
function paragraph(s,x,y,w,h,start=22,min=14,lineGap=1.3){let size=start,lines;do{lines=wrap(s,w,size);if(lines.length*size*lineGap<=h)break;size--;}while(size>=min);if(size<min)throw Error('条件が長すぎます。出力するだん数や条件を減らしてください。');lines.forEach((l,i)=>text(l,x,y+i*size*lineGap,size));}
function qrCode(x,y,side){const t=ctx.getTransform(),n=qr.getModuleCount(),square=Math.floor(side*Math.min(t.a,t.d));const px=Math.round(t.e+x*t.a+(side*t.a-square)/2),py=Math.round(t.f+y*t.d+(side*t.d-square)/2),module=Math.floor(square/(n+8)),actual=(n+8)*module,ox=px+Math.floor((square-actual)/2),oy=py+Math.floor((square-actual)/2);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#fff';ctx.fillRect(px,py,square,square);ctx.fillStyle='#000';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))ctx.fillRect(ox+(c+4)*module,oy+(r+4)*module,module,module);ctx.restore();}
function dateOf(at){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(at));}
function render(){
 const r=result,c=r.c;const roundLabels=c.rounds.map(value=>{let label=value.replace(/^【|】$/g,'').trim();if(label.startsWith(r.series_title))label=label.slice(r.series_title.length).trim();return label;});
 canvas.width=background.naturalWidth*scale;canvas.height=background.naturalHeight*scale;
 ctx.drawImage(background,0,0,canvas.width,canvas.height);ctx.save();ctx.scale(canvas.width/1152,canvas.height/1344);
 fit('CARD ALBUM / COLLECTION REPORT',266,74,384,20,17,'#ffffff',600,'center');
 fit(r.series_title,95,165,620,70,30,'#593565',700);
 text('所持記録に基づく集計',930,58,24,'#694777',500,'center');
 fit(roundLabels.length===0?'総合':roundLabels.length===1?roundLabels[0]:'複数選択',930,150,338,70,27,'#643c75',700,'center');
 const metrics=[['対象アカウント',r.participants,'件',258],['集計カード総枚数',r.total,'枚',624],['集計されたカード',r.types,'種類',983]];
 for(const [label,n,unit,x] of metrics){fit(label,x,268,230,22,18,'#69516f',500,'center');const value=fmt(n);fit(value+' '+unit,x,322,230,49,28,'#593565',650,'center');}
 const rows=r.counts.map((n,i)=>({n,i})).filter(x=>x.n>0);pages=Math.max(1,Math.ceil(rows.length/capacity));page=Math.min(page,pages-1);
 fit('レアリティ別の所持割合'+(pages>1?`  （内訳 ${page+1}/${pages}）`:''),65,453,1000,33,26,'#65416e',600);
 if(r.total){
  const cx=254,cy=669,radius=133,thickness=51;let angle=-Math.PI/2;
  for(const {n,i} of rows){const end=angle+n/r.total*Math.PI*2;ctx.beginPath();ctx.strokeStyle=colors[i];ctx.lineWidth=thickness;ctx.arc(cx,cy,radius,angle,end);ctx.stroke();angle=end;}
  text('総枚数',cx,654,24,'#82638c',400,'center');fit(fmt(r.total),cx,700,195,42,24,'#593565',650,'center');
  const visible=rows.slice(page*capacity,page*capacity+capacity),gap=capacity===3?110:capacity===5?78:visible.length<=4?69:visible.length<=6?51:37,size=visible.length<=4?30:visible.length<=6?27:23;
  const top=669-(visible.length-1)*gap/2;
  visible.forEach(({n,i},j)=>{const y=top+j*gap;ctx.fillStyle=colors[i];ctx.beginPath();ctx.arc(495,y-9,8,0,Math.PI*2);ctx.fill();const name=labels(c.series)[i],nameSize=capacity<9?21:Math.min(size,25),nameLines=wrap(name,195,nameSize);if(nameLines.length>1){if(nameLines.length*23>gap-4)throw Error('レアリティ名が表示領域に収まりません。画像の配置調整が必要です。');nameLines.forEach((part,k)=>text(part,519,y-(nameLines.length-1)*11.5+k*23,nameSize,'#65466d',500));}else fit(name,519,y,200,size,21,'#65466d',500);fit(fmt(n)+' 枚',931,y,188,size,18,'#65466d',400,'right');fit((n/r.total*100).toFixed(1)+'%',1080,y,134,size+2,20,'#593565',600,'right');});
 }else text('集計対象データなし',576,675,38,'#795a85',500,'center');

 text('集計条件',135,918,30,'#40756f',600);
 const excludes=classifications.filter(([key])=>c.excluded.includes(key)).map(x=>x[1]);
 paragraph(`対象者：全シリーズ合計 ${fmt(c.minimum)}枚以上 ／ 対象：${roundLabels.length?roundLabels.join('・'):'総合'}\n除外：${excludes.length?excludes.join('・'):'なし'}\n数え方：${c.unique?'1アカウント・1種類につき1枚':'同じカードの複数所持を含む'}`,70,958,1000,65,22,17,1.15);
 text('調査日',132,1072,26,'#765483',500);fit(dateOf(r.at).replaceAll('-',' / ')+'（日本時間）',258,1072,585,29,22);
 text('注意事項',105,1180,24,'#82628c',600);
 let noteSize=19;while(noteSize>16){ctx.font=`400 ${noteSize}px "Zen Maru Gothic",sans-serif`;if(reportNotes.every(note=>ctx.measureText(note).width<=580))break;noteSize--;}
 reportNotes.forEach((note,i)=>{text('・',247,1137+i*21.5,noteSize);text(note,270,1137+i*21.5,noteSize);});
 qrCode(938,1040,152);fit('新規登録はこちら',1014,1239,190,23,18,'#fff',600,'center');
 text('いつもご利用ありがとうございます',45,1320,18,'#91749e',400);text('カードアルバム',1120,1291,22,'#765483',600,'right');text('https://iprimaker.github.io/card-management/',1120,1320,17,'#765483',400,'right');
 ctx.restore();return {pages,page,width:canvas.width,height:canvas.height};
}
return render();
}});})();
