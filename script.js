const DailyMessage = (() => {
 const messages = ["何気ない毎日に、小さな幸せを。", "好きなものを、大切にする暮らし。", "今日も、自分らしい一日を。", "心がときめく瞬間を、大切に。", "暮らしの中に、私だけのご褒美を。", "ささやかな幸せが、毎日を彩る。", "小さな積み重ねが、未来の私をつくる。", "今日の一歩が、明日の楽しみになる。", "未来の私へ、小さな贈りものを。", "ゆっくりでも、ちゃんと前に進んでいる。", "今日の選択が、未来を優しく変えていく。", "夢に向かって、少しずつ。", "お金を大切にすることは、暮らしを大切にすること。", "心が満たされる使い方を選ぼう。", "本当に好きなものに、お金を使おう。", "我慢よりも、心地よい選択を。", "貯める楽しさも、使う喜びも。", "大切なのは、金額よりも納得できる選択。", "無理せず、私のペースで。", "完璧じゃなくても、素敵な毎日。", "頑張った自分に、優しい気持ちを。", "誰かと比べず、私らしく。", "心に余白のある暮らしを。", "自分を喜ばせることも、大切なこと。", "丁寧に暮らすことは、未来を愛すること。", "今日という日を、美しく重ねて。", "お気に入りに囲まれる、心豊かな暮らし。", "幸せは、日々の小さな選択から。", "私の未来に、たくさんのときめきを。", "明日もきっと、素敵な一日になる。"];
 const key = 'my-kakeibo-daily-message';
 let state, timer;
 function dateKey(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
 function valid(v){return v && typeof v.date==='string' && Number.isInteger(v.index) && v.index>=0 && v.index<messages.length;}
 function pick(now){const today=dateKey(now);if(!state){try{const v=JSON.parse(localStorage.getItem(key));if(valid(v))state=v;}catch{}}
 if(state?.date===today)return messages[state.index];
 const previous=state?.index;const choices=messages.map((_,i)=>i).filter(i=>i!==previous);state={date:today,index:choices[Math.floor(Math.random()*choices.length)]};try{localStorage.setItem(key,JSON.stringify(state));}catch{}return messages[state.index];}
 function render(){const now=new Date();const card=document.querySelector('.message-card');if(card){const h=card.querySelector('h3');const p=card.querySelector('.message-content p');if(h)h.textContent='今日のひとこと';if(p)p.textContent=pick(now);}clearTimeout(timer);const next=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);timer=setTimeout(render,Math.max(100,next-now+50));}
 document.addEventListener('DOMContentLoaded',render);document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});window.addEventListener('focus',render);
 return {render};
})();
// Local app icon settings; no external image requests.
window.KakeiboIcon=(()=>{
 const key='my-kakeibo-icon';
 const presets=[['Flower', '#EAC6D0', '#69535B', 'M12 8C8 1 3 5 6 10C-1 10 1 18 8 16C6 23 14 25 15 18C21 22 26 15 19 12C24 6 16 2 12 8Z M12 10a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5Z'], ['Ribbon', '#EDC2CA', '#914C70', 'M10 10C6 3 1 4 2 9C3 13 8 12 10 10M14 10C18 3 23 4 22 9C21 13 16 12 14 10M10 9Q12 8 14 9L14 12Q12 13 10 12ZM11 12Q8 16 6 21M13 12Q16 15 19 20'], ['Botanical', '#BED8A7', '#45634B', 'M5 20C1 11 8 3 21 3C22 15 15 22 5 20ZM3 22Q10 12 18 6M9 15L8 10M13 11L17 12'], ['Classic', '#E1C48E', '#70583D', 'M4 7Q3 7 3 9V19Q3 21 5 21H19Q21 21 21 19V9Q21 7 19 7ZM4 7L17 3Q19 2 19 5V7M21 12H16Q13 12 13 15Q13 18 16 18H21M16 15h.1'], ['Elegant', '#CEB6E9', '#59416F', 'M3 9Q3 8 4 7L8 3H16L20 7Q21 8 21 9L12 21ZM3 9H21M8 3L7 9L12 21L17 9L16 3'], ['Pure Blue', '#AFD9F2', '#3D6384', 'M12 2Q13 10 22 12Q13 14 12 22Q11 14 2 12Q11 10 12 2Z M20 2v4M18 4h4'], ['Minimal', '#F7F2E8', '#69535B', 'M12 21C10 19 2 14 2 8C2 2 9 1 12 7C15 1 22 2 22 8C22 14 14 19 12 21Z'], ['Savings', '#EAD39E', '#70554E', 'M5 10Q7 5 13 5Q16 5 18 7L20 4L21 9Q23 10 23 13V15L20 16L19 20H16L15 17Q11 18 8 17L7 20H4L4 15Q2 13 4 10Z M4 11C0 12 0 7 2 7C4 7 3 10 1 9M10 8Q12 7 14 8M19 11h.1']];
 const defaults=()=>({preset:0,bg:presets[0][1],fg:presets[0][2],image:''});
 const hex=s=>typeof s==='string'&&/^#[0-9a-f]{6}$/i.test(s);
 const valid=v=>!!v&&Number.isInteger(v.preset)&&v.preset>=0&&v.preset<presets.length&&hex(v.bg)&&hex(v.fg)&&typeof v.image==='string'&&v.image.length<=1500000&&(!v.image||/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(v.image));
 function get(){try{const v=JSON.parse(localStorage.getItem(key));return valid(v)?v:defaults()}catch{return defaults()}}
 function uri(v=get()){if(v.image)return v.image;return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="13" fill="${v.bg}"/><path d="${presets[v.preset][3]}" transform="translate(14 14) scale(1.5)" fill="none" stroke="${v.fg}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`)}
 function apply(v=get()){let link=document.querySelector('link[data-kakeibo-icon]');if(!link){link=document.createElement('link');link.rel='icon';link.dataset.kakeiboIcon='';document.head.append(link)}link.href=uri(v);link.type=v.image?'image/png':'image/svg+xml'}
 function mount(area){const card=area.querySelector('.dressup-section .settings-card');if(!card)return;const el=document.createElement('div');el.className='image-design-item';el.innerHTML=`<button type="button" class="settings-item master-toggle" aria-expanded="false" aria-controls="icon-design-panel"><span>アイコン管理<small>デザイン・色・画像</small></span><b class="master-arrow">›</b></button><div id="icon-design-panel" hidden><div class="font-design-fields"><div class="kb-icon-preview"><img alt="アイコンのプレビュー"><span></span></div><div class="kb-icon-grid"></div><label>背景色<input type="color" data-bg></label><div data-palette="bg" class="kb-icon-palette"></div><label>アイコン色<input type="color" data-fg></label><div data-palette="fg" class="kb-icon-palette"></div><label>オリジナル画像（中央を正方形に切り取り）<input type="file" accept="image/png,image/jpeg,image/webp" data-file></label><button type="button" class="image-design-reset" data-clear>画像を解除する</button><button type="button" class="save-transaction" data-save>設定を保存する</button><button type="button" class="image-design-reset" data-reset>初期設定に戻す</button></div></div>`;card.append(el);const p=el.querySelector('#icon-design-panel'),toggle=el.querySelector('button');let draft=get(),busy=false,revision=0;const q=s=>p.querySelector(s);function draw(){q('img').src=uri(draft);q('.kb-icon-preview span').textContent=window.KakeiboIdentity.get().name;q('[data-bg]').value=draft.bg;q('[data-fg]').value=draft.fg;for(const k of ['bg','fg'])q('[data-'+k+']').disabled=!!draft.image;q('[data-clear]').hidden=!draft.image;q('[data-save]').disabled=busy;p.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(!draft.image&&Number(b.dataset.preset)===draft.preset)));p.querySelectorAll('[data-color]').forEach(b=>b.disabled=!!draft.image)}
 presets.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.dataset.preset=i;const img=document.createElement('img');img.src=uri({preset:i,bg:v[1],fg:v[2],image:''});img.alt='';b.append(img,document.createTextNode(v[0]));b.onclick=()=>{revision++;busy=false;draft={preset:i,bg:v[1],fg:v[2],image:''};draw()};q('.kb-icon-grid').append(b)});
 for(const k of ['bg','fg']){q('[data-'+k+']').oninput=e=>{draft[k]=e.target.value;draw()};for(const c of Theme.swatches()){const b=document.createElement('button');b.type='button';b.dataset.color=c;b.style.backgroundColor=c;b.setAttribute('aria-label',c);b.onclick=()=>{draft[k]=c;draw()};q('[data-palette="'+k+'"]').append(b)}}
 q('[data-file]').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const ticket=++revision;busy=true;draw();let url;try{if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>15*1024*1024)throw Error('PNG・JPEG・WebPの15MB以下の画像を選択してください。');url=URL.createObjectURL(f);const im=new Image();im.src=url;await im.decode();const s=Math.min(im.naturalWidth,im.naturalHeight);if(!s)throw Error('画像を読み込めません。');const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const ctx=canvas.getContext('2d');ctx.drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,512,512);const image=canvas.toDataURL('image/png');if(!valid({...draft,image}))throw Error('画像の容量が大きすぎます。');if(ticket===revision)draft.image=image}catch(err){if(ticket===revision)KakeiboMessage.notify(err.message)}finally{if(url)URL.revokeObjectURL(url);if(ticket===revision){busy=false;draw()}}};
 q('[data-clear]').onclick=()=>{revision++;busy=false;draft.image='';draw()};q('[data-reset]').onclick=()=>{revision++;busy=false;draft=defaults();draw()};q('[data-save]').onclick=()=>{if(busy||!valid(draft))return;try{localStorage.setItem(key,JSON.stringify(draft));apply(draft);KakeiboMessage.notify('保存しました。')}catch{KakeiboMessage.notify('保存できませんでした。保存容量を確認してください。')}};toggle.onclick=()=>{p.hidden=!p.hidden;toggle.setAttribute('aria-expanded',String(!p.hidden));toggle.querySelector('b').textContent=p.hidden?'›':'⌄'};draw()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>apply());else apply();document.addEventListener('kakeibo:refresh',e=>{if(e.detail==='restore')apply()});return {key,get,valid,apply,mount,uri};
})();
// Personal app identity. Keep backup format identifier independent of display name.
window.KakeiboIdentity = (() => {
 const key='my-kakeibo-identity';
 const defaults=()=>({name:'My Kakeibo',subtitle:'わたしの家計簿',show:true});
 const valid=v=>!!v&&typeof v==='object'&&!Array.isArray(v)&&typeof v.name==='string'&&v.name.trim().length>0&&v.name.length<=30&&typeof v.subtitle==='string'&&v.subtitle.length<=30&&typeof v.show==='boolean';
 function get(){try{const v=JSON.parse(localStorage.getItem(key));return valid(v)?{...defaults(),...v}:defaults();}catch(e){return defaults();}}
 function apply(v=get()){const h=document.querySelector('.hero .brand h1'),sub=document.querySelector('.hero .subtitle');if(h)h.textContent=v.name;const profile=document.querySelector(".settings-profile");if(profile){profile.querySelector("h3").textContent=v.name;profile.querySelector("p").textContent=v.subtitle;profile.querySelector("p").hidden=!v.show||!v.subtitle;}if(sub){sub.textContent=v.subtitle;sub.hidden=!v.show||!v.subtitle;}document.title=v.name;}
 function mount(area){const card=area.querySelector('.dressup-section .settings-card');if(!card)return;const el=document.createElement('div');el.className='image-design-item';el.innerHTML=`<button type="button" class="settings-item master-toggle" aria-expanded="false" aria-controls="identity-design-panel"><span>アプリ名管理<small>名前・サブタイトル</small></span><b class="master-arrow">›</b></button><div id="identity-design-panel" hidden><div class="font-design-fields"><div class="font-design-preview identity-preview"><span data-name-preview></span><span data-sub-preview></span></div><label>アプリ名<input data-name maxlength="30" required></label><label>サブタイトル<input data-sub maxlength="30"></label><label class="identity-check"><input type="checkbox" data-show>サブタイトルを表示する</label><div class="identity-samples"></div><button type="button" class="save-transaction" data-save>設定を保存する</button><button type="button" class="image-design-reset" data-reset>初期設定に戻す</button></div></div>`;card.append(el);const panel=el.querySelector('#identity-design-panel'),toggle=el.querySelector('button'),name=panel.querySelector('[data-name]'),sub=panel.querySelector('[data-sub]'),show=panel.querySelector('[data-show]');
 const draft=()=>({name:name.value.trim(),subtitle:sub.value,show:show.checked});
 function preview(){const v=draft();panel.querySelector('[data-name-preview]').textContent=v.name||defaults().name;const sp=panel.querySelector('[data-sub-preview]');sp.textContent=v.subtitle;sp.hidden=!v.show||!v.subtitle;}
 function fill(v){name.value=v.name;sub.value=v.subtitle;show.checked=v.show;preview();}
 for(const n of ['My Kakeibo','Lumi.','My Little Life','Dear Diary','Maison de Moi','Bloom.','Mon Journal','Little Fortune']){const btn=document.createElement('button');btn.type='button';btn.textContent=n;btn.onclick=()=>{name.value=n;preview();};panel.querySelector('.identity-samples').append(btn);}
 name.oninput=sub.oninput=show.onchange=preview;panel.querySelector('[data-reset]').onclick=()=>fill(defaults());panel.querySelector('[data-save]').onclick=()=>{const v=draft();if(!valid(v)){KakeiboMessage.notify('アプリ名を1〜30文字で入力してください。');return;}try{localStorage.setItem(key,JSON.stringify(v));apply(v);KakeiboMessage.notify('保存しました。');}catch(e){KakeiboMessage.notify('保存できませんでした。');}};toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));toggle.querySelector('b').textContent=panel.hidden?'›':'⌄';};fill(get());}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>apply());else apply();document.addEventListener('kakeibo:refresh',e=>{if(e.detail==='restore')apply();});return {key,get,valid,apply,mount};
})();
// Independent typography preferences (local fonts, no network).
window.KakeiboFonts = (() => {
 const key='my-kakeibo-fonts';
 const options={title:{original:['従来の手書き風',null],classic:['Classic','Georgia, serif'],elegant:['Elegant','"Times New Roman", serif'],modern:['Modern','Arial, sans-serif'],natural:['Natural','"Trebuchet MS", sans-serif'],romantic:['Romantic','"Segoe Script", "Snell Roundhand", cursive']},body:{original:['従来の明朝体',null],mincho:['明朝体','"Yu Mincho", "Hiragino Mincho ProN", "MS PMincho", serif'],gothic:['ゴシック体','"Yu Gothic", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif'],rounded:['丸ゴシック風','"Hiragino Maru Gothic ProN", "Yu Gothic", Meiryo, sans-serif'],system:['標準システム','system-ui, sans-serif']},number:{original:['従来の数字',null],classic:['Classic','Georgia, serif'],elegant:['Elegant','"Times New Roman", serif'],modern:['Modern','Arial, sans-serif'],natural:['Natural','"Trebuchet MS", sans-serif'],mono:['等幅数字','"Courier New", monospace']}};
 const defaults=()=>({title:'original',body:'original',number:'original',scale:100});
 const valid=v=>!!v&&typeof v==='object'&&!Array.isArray(v)&&(v.scale===undefined||(Number.isInteger(v.scale)&&v.scale>=90&&v.scale<=140&&v.scale%5===0))&&Object.keys(options).every(k=>typeof v[k]==='string'&&Object.hasOwn(options[k],v[k]));
 function get(){try{const v=JSON.parse(localStorage.getItem(key));return valid(v)?{...defaults(),...v}:defaults();}catch(e){return defaults();}}
 function apply(v=get()){document.documentElement.style.fontSize=(v.scale||100)+'%';for(const k of Object.keys(options)){const f=options[k][v[k]][1];if(f)document.documentElement.style.setProperty('--kb-font-'+k,f);else document.documentElement.style.removeProperty('--kb-font-'+k);}}
 function mount(area){const card=area.querySelector('.dressup-section .settings-card');if(!card)return;const el=document.createElement('div');el.className='image-design-item';el.innerHTML='<button type="button" class="settings-item master-toggle" aria-expanded="false" aria-controls="font-design-panel"><span>フォント・文字サイズ管理<small>英字・日本語・数字の書体とサイズ</small></span><b class="master-arrow">›</b></button><div id="font-design-panel" hidden></div>';card.append(el);const panel=el.querySelector('div'),toggle=el.querySelector('button');let draft=get();const labels={title:'英字タイトル',body:'日本語本文',number:'金額・数字'};function draw(){panel.innerHTML='<div class="font-design-fields">'+Object.keys(options).map(k=>`<label>${labels[k]}<select data-font="${k}">${Object.entries(options[k]).map(([id,o])=>`<option value="${id}" ${draft[k]===id?'selected':''}>${o[0]}</option>`).join('')}</select></label>`).join('')+'<label>文字サイズ <output data-scale-value></output><input type="range" min="90" max="140" step="5" data-scale></label><div class="font-size-presets"><button type="button" data-size="100">標準</button><button type="button" data-size="115">大きめ</button><button type="button" data-size="130">特大</button></div><div class="font-design-preview"><span data-sample="title">My Kakeibo</span><span data-sample="body">暮らしを、丁寧に。</span><strong data-sample="number">¥125,000</strong></div><button type="button" class="save-transaction" data-save>設定を保存する</button><button type="button" class="image-design-reset" data-reset>初期設定に戻す</button></div>';const preview=()=>{panel.querySelector('[data-scale]').value=draft.scale;panel.querySelector('[data-scale-value]').textContent=draft.scale+'%';panel.querySelector('.font-design-preview').style.setProperty('--preview-scale',draft.scale/(get().scale||100));for(const k of Object.keys(options))panel.querySelector(`[data-sample="${k}"]`).style.fontFamily=options[k][draft[k]][1]||({title:'"Segoe Script", cursive',body:'"Yu Mincho", serif',number:'"Times New Roman", serif'}[k]);};panel.querySelector('[data-scale]').oninput=e=>{draft.scale=Number(e.target.value);preview();};panel.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{draft.scale=Number(b.dataset.size);preview();});panel.querySelectorAll('[data-font]').forEach(b=>b.onchange=()=>{draft[b.dataset.font]=b.value;preview();});panel.querySelector('[data-save]').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(draft));apply(draft);KakeiboMessage.notify('保存しました。');}catch(e){KakeiboMessage.notify('保存できませんでした。');}};panel.querySelector('[data-reset]').onclick=()=>{draft=defaults();draw();};preview();}toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));toggle.querySelector('b').textContent=panel.hidden?'›':'⌄';};draw();}
 apply();document.addEventListener('kakeibo:refresh',e=>{if(e.detail==='restore')apply();});return {key,get,valid,mount,apply};
})();

window.HomeWidgets = (()=>{
 const key='my-kakeibo-home-widgets';
 const labels={balance:'月間収支',chart:'予算円グラフ',message:'今日のひとこと',quick:'クイック操作',recent:'最近の取引',goals:'貯金目標',recurring:'定期取引の予定'};
 const defaults=()=>['quick','balance','chart','message','recent','goals','recurring'].map(id=>({id,on:['quick','balance','chart','message'].includes(id)}));
 const valid=v=>Array.isArray(v)&&v.length===7&&new Set(v.map(x=>x?.id)).size===7&&v.every(x=>x&&Object.hasOwn(labels,x.id)&&typeof x.on==='boolean');
 const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
 const get=()=>{const v=read(key,null);return valid(v)?v:defaults()};
 const yen=n=>'¥'+Number(n).toLocaleString('ja-JP');
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const date=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 function render(){
  const content=document.querySelector('.content');if(!content)return;
  const nodes={balance:content.querySelector('.balance-card'),message:content.querySelector('.message-card'),quick:content.querySelector('.quick-actions')};
  const chart=content.querySelector('.home-expense-chart');
  if(chart){let card=content.querySelector('[data-home-widget="chart"]');if(!card){card=document.createElement('section');card.className='home-widget-card';card.dataset.homeWidget='chart';content.append(card);card.append(chart);}nodes.chart=card;}
  const month=document.querySelector('.month-selector span')?.textContent.match(/(\d+)年(\d+)月/);const prefix=month?`${month[1]}-${month[2].padStart(2,'0')}`:date(new Date()).slice(0,7);
  const tx=read('my-kakeibo-transactions',[]).filter(t=>t.date?.startsWith(prefix)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
  const goals=read('my-kakeibo-goals',[]);const rules=read('my-kakeibo-recurring',[]);const today=date(new Date());
  const upcoming=[];for(const r of rules){if(!r.enabled||!Master.names(r.type).includes(r.category)||!Master.payments().includes(r.payment))continue;const d=new Date(Math.max(new Date(today+'T00:00:00').getTime(),new Date(r.start+'T00:00:00').getTime(),new Date(r.cursor+'T00:00:00').getTime()));for(let i=0;i<370;i++,d.setDate(d.getDate()+1)){const day=date(d);if(r.end&&day>r.end)break;const due=r.frequency==='weekly'?d.getDay()===r.weekday:d.getDate()===Math.min(r.day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate())&&(r.frequency==='monthly'||d.getMonth()+1===r.month);if(due){upcoming.push({...r,next:day});break;}}}
  const rows=(items,fn)=>items.map(fn).join('')||'<p class="budget-help">まだ登録がありません。</p>';
  const line=(name,detail,value)=>`<div class="home-widget-line"><span>${esc(name)}<small>${esc(detail)}</small></span><strong>${esc(value)}</strong></div>`;
  const html={recent:rows(tx,t=>line(t.name,t.date,(t.type==='収入'?'+':'−')+yen(t.amount))),goals:rows(goals,g=>{const a=g.initial+g.entries.reduce((s,e)=>s+e.amount,0),p=Math.max(0,Math.min(100,a/g.target*100));return line(g.name,'目標 '+yen(g.target),yen(a))+`<div class="goal-track"><div style="width:${p}%"></div></div>`}),recurring:rows(upcoming.sort((a,b)=>a.next.localeCompare(b.next)).slice(0,5),r=>line(r.name,r.next,(r.type==='収入'?'+':'−')+yen(r.amount)))};
  for(const id of ['recent','goals','recurring']){let el=content.querySelector(`[data-home-widget="${id}"]`);if(!el){el=document.createElement('section');el.className='home-widget-card';el.dataset.homeWidget=id;content.append(el);}el.innerHTML=`<h3>${labels[id]}</h3>${html[id]}`;nodes[id]=el;}
  content.classList.add('home-widget-layout');get().forEach((w,i)=>{const el=nodes[w.id];if(el){el.style.order=i;el.classList.toggle('home-widget-off',!w.on);}});
 }
 function mount(area){const card=area.querySelector('.dressup-section .settings-card');if(!card)return;const el=document.createElement('div');el.className='image-design-item';el.innerHTML='<button type="button" class="settings-item master-toggle" aria-expanded="false" aria-controls="home-widget-panel"><span>ホーム画面管理<small>表示項目・並び順の変更</small></span><b class="master-arrow">›</b></button><div id="home-widget-panel" hidden></div>';card.append(el);const toggle=el.querySelector('button'),panel=el.querySelector('#home-widget-panel');let draft=get();function draw(){panel.innerHTML='<p class="budget-help">表示項目を選び、上下ボタンで順番を変更できます。</p>'+draft.map((w,i)=>`<div class="home-widget-setting"><label><input type="checkbox" data-on="${i}" ${w.on?'checked':''}> ${labels[w.id]}</label><button type="button" data-up="${i}" ${i===0?'disabled':''} aria-label="上へ">↑</button><button type="button" data-down="${i}" ${i===6?'disabled':''} aria-label="下へ">↓</button></div>`).join('')+'<button type="button" class="save-transaction" data-save>設定を保存する</button><button type="button" class="image-design-reset" data-reset>初期設定に戻す</button>';panel.querySelectorAll('[data-on]').forEach(b=>b.onchange=()=>draft[+b.dataset.on].on=b.checked);for(const k of ['up','down'])panel.querySelectorAll(`[data-${k}]`).forEach(b=>b.onclick=()=>{const i=+b.dataset[k],j=i+(k==='up'?-1:1);[draft[i],draft[j]]=[draft[j],draft[i]];draw();});panel.querySelector('[data-save]').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(draft));render();KakeiboMessage.notify('保存しました。');}catch(e){KakeiboMessage.notify('保存できませんでした。');}};panel.querySelector('[data-reset]').onclick=()=>{draft=defaults();draw();};}toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));};draw();}
 document.addEventListener('DOMContentLoaded',()=>{setTimeout(render,0);document.addEventListener('kakeibo:refresh',render);document.addEventListener('kakeibo:month',()=>setTimeout(render,0));document.querySelector('.bottom-nav button').addEventListener('click',render);});
 return {key,get,valid,mount,render};
})();

document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".hero");
    const content = document.querySelector(".content");
    const nav = document.querySelector(".bottom-nav");
    const navButtons = nav.querySelectorAll("button");
    const actionButtons = document.querySelectorAll(".action-button");

    const pageArea = document.createElement("section");
    pageArea.className = "sub-page";
    pageArea.hidden = true;
    nav.before(pageArea);

    // 画面切り替え
    function showPage(index) {

        navButtons.forEach((button, i) => {
            button.classList.toggle("active", i === index);

            if (i === index) {
                button.setAttribute("aria-current", "page");
            } else {
                button.removeAttribute("aria-current");
            }
        });

        hero.hidden = index !== 0;
        content.hidden = index !== 0;
        pageArea.hidden = index === 0;

        window.scrollTo(0, 0);
    }

    // 下部メニュー
    navButtons.forEach((button, index) => {

        button.addEventListener("click", () => {
            showPage(index);
        });

    });

    // ホームのレポートボタン
    actionButtons[2].addEventListener("click", () => {
        showPage(2);
    });

    showPage(0);

});

/* =========================
   自動集計・月別データ連動
========================= */

document.addEventListener("DOMContentLoaded", () => {

    const storageKey = "my-kakeibo-transactions";

    const navButtons =
        document.querySelectorAll(".bottom-nav button");

    const actionButtons =
        document.querySelectorAll(".action-button");

    const pageArea =
        document.querySelector(".sub-page");

    const now = new Date();

    const restoredMonth = window.KakeiboView.initialMonth();
    let selectedYear = restoredMonth?.[0] ?? now.getFullYear();
    let selectedMonth = restoredMonth?.[1] ?? now.getMonth() + 1;

    let analysisTab = "category";

    const yen = amount =>
        "¥" + Math.abs(amount).toLocaleString("ja-JP");

    function signedYen(amount) {
        return (amount < 0 ? "−" : amount > 0 ? "+" : "")
            + yen(amount);
    }

    function escapeHTML(value) {
        return String(value).replace(
            /[&<>"']/g,
            char => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[char]
        );
    }

    // 保存された取引を読み込む
    function getTransactions() {

        try {

            const saved = localStorage.getItem(storageKey);
            const data = saved ? JSON.parse(saved) : [];

            if (!Array.isArray(data)) {
                throw new Error("Invalid data");
            }

            return data.filter(item =>
                item &&
                typeof item.date === "string" &&
                Number.isSafeInteger(item.amount) &&
                item.amount > 0
            );

        } catch (error) {

            console.error("取引データの読み込みエラー", error);
            throw error;

        }
    }

    function monthKey(year, month) {

        return `${year}-${String(month).padStart(2, "0")}`;

    }

    
function getBudget() {

    const saved = localStorage.getItem(
        "my-kakeibo-budgets"
    );

    const budgets = saved ? JSON.parse(saved) : {};

    const key = monthKey(
        selectedYear,
        selectedMonth
    );

    const amount = budgets[key]?.total;

    return Number.isSafeInteger(amount) && amount > 0
        ? amount
        : 100000;

}


    // 指定月の取引を取得
    function getMonthlyTransactions(year, month) {

        const key = monthKey(year, month);

        return getTransactions().filter(
            item => item.date.slice(0, 7) === key
        );

    }

    // 月別の収入・支出を集計
    function getMonthlySummary(year, month) {

        const items = getMonthlyTransactions(year, month);

        const income = items
            .filter(item => item.type === "収入")
            .reduce((sum, item) => sum + item.amount, 0);

        const expense = items
            .filter(item => item.type === "支出")
            .reduce((sum, item) => sum + item.amount, 0);

        return {
            income,
            expense,
            balance: income - expense
        };

    }

    // カテゴリー別集計
    function getCategorySummary() {

        const items = getMonthlyTransactions(
            selectedYear,
            selectedMonth
        );

        const result = new Map();

        items
            .filter(item => item.type === "支出")
            .forEach(item => {

                const name = item.category || "その他";

                result.set(
                    name,
                    (result.get(name) || 0) + item.amount
                );

            });

        return [...result.entries()]
            .map(([name, amount]) => ({
                name,
                amount,
                color: Master.color(name)
            }))
            .sort((a, b) => b.amount - a.amount);

    }

    // 月の切り替え
    function changeMonth(direction) {

        const date = new Date(
            selectedYear,
            selectedMonth - 1 + direction,
            1
        );

        window.KakeiboView.setMonth(date.getFullYear(), date.getMonth() + 1);

    }

    function monthLabel() {

        return `${selectedYear}年${selectedMonth}月`;

    }

    function getPreviousMonth() {

        const date = new Date(
            selectedYear,
            selectedMonth - 2,
            1
        );

        return {
            year: date.getFullYear(),
            month: date.getMonth() + 1
        };

    }

    // ホーム画面を更新
    function updateHome() {

        const summary = getMonthlySummary(
            selectedYear,
            selectedMonth
        );

        const budget = getBudget();

        const rate = summary.expense / budget * 100;

        const remaining = budget - summary.expense;

        document.querySelector(
            ".month-selector span"
        ).textContent = monthLabel();

        document.querySelector(
            ".main-amount"
        ).textContent = yen(summary.expense);

        document.querySelector(
            ".budget-label"
        ).textContent = "予算 " + yen(budget);

        document.querySelector(
            ".progress-row > span"
        ).textContent = Math.round(rate) + "%";

        const progress = document.querySelector(
            ".progress-fill"
        );

        progress.style.width =
            Math.min(rate, 100) + "%";

        progress.style.background =
            rate > 100 ? Theme.color("#9C4F68") : "";

        const balanceRows = document.querySelectorAll(
            ".balance-details .balance-row"
        );

        balanceRows[0].lastElementChild.textContent =
            yen(summary.income);

        balanceRows[1].lastElementChild.textContent =
            "−" + yen(summary.expense);

        balanceRows[2].lastElementChild.textContent =
            signedYen(summary.balance);

        balanceRows[2].style.color =
            summary.balance < 0 ? Theme.color("#9C4F68") : Theme.color("#526B50");

        DailyMessage.render();

    }

    // 円グラフの作成
    function renderCostBreakdown(){const totals={fixed:0,variable:0,other:0};for(const t of getMonthlyTransactions(selectedYear,selectedMonth)){if(t.type!=='支出')continue;totals[t.costType==='fixed'?'fixed':t.costType==='variable'?'variable':'other']+=t.amount;}const sum=Object.values(totals).reduce((a,b)=>a+b,0);return `<section class="kb-cost-breakdown"><h3>固定費・変動費</h3>${[['fixed','固定費','--kb-role-report'],['variable','変動費','--kb-role-expense'],['other','未分類','--kb-role-surface']].map(([k,label,c])=>`<div class="kb-cost-row"><span>${label}</span><strong>${yen(totals[k])}</strong><div class="goal-track"><div style="width:${sum?totals[k]/sum*100:0}%;background:var(${c})"></div></div></div>`).join('')}<p class="budget-help">取引編集で支出の種類を設定できます。未設定の取引は未分類に集計します。</p></section>`;}
    function renderRealCategory() {

        const categories = getCategorySummary();

        const total = categories.reduce(
            (sum, item) => sum + item.amount, 0
        );

        let start = 0;

        const segments = categories.map(item => {

            const end = start + item.amount / total * 100;

            const segment =
                `${item.color} ${start}% ${end}%`;

            start = end;

            return segment;

        });

        const background = total > 0
            ? `conic-gradient(${segments.join(",")})`
            : Theme.color("#E8E1DC");

        const rows = categories.map(item => {

            const percent = Math.round(
                item.amount / total * 100
            );

            return `
                <div class="category-row">

                    <span class="category-dot"
                          style="background:${item.color}">
                    </span>

                    <span class="category-name">
                        ${escapeHTML(item.name)}
                    </span>

                    <span class="category-percent">
                        ${percent}%
                    </span>

                    <span class="category-amount">
                        ${yen(item.amount)}
                    </span>

                </div>
            `;

        }).join("");

        return `
            <div class="donut-area">

                <div class="donut-chart"
                     style="background:${background}">

                    <div class="donut-center">
                        <p>支出合計</p>
                        <strong>${yen(total)}</strong>
                    </div>

                </div>


            </div>

            <div class="category-list">

                ${total > 0 ? rows : `
                    <p class="no-data">
                        この月の支出はまだありません。
                    </p>
                `}

            </div>
            ${renderCostBreakdown()}
        `;

    }

    // 過去6か月の支出推移
    function renderRealTrend() {
        const now = new Date();
        const end = now.getFullYear()*12+now.getMonth();
        const grouped = new Map();
        let first = end;
        for (const t of getTransactions()) {
            if (!/^\d{4}-(0[1-9]|1[0-2])/.test(t.date) || !["収入","支出"].includes(t.type)) continue;
            const n = Number(t.date.slice(0,4))*12+Number(t.date.slice(5,7))-1;
            if(n>end) continue;
            first=Math.min(first,n);
            const v=grouped.get(n)||{income:0,expense:0};
            v[t.type==="収入"?"income":"expense"]+=t.amount;grouped.set(n,v);
        }
        const months=Array.from({length:end-first+1},(_,i)=>({n:first+i,...(grouped.get(first+i)||{income:0,expense:0})}));
        const average=Math.round(months.reduce((sum,v)=>sum+v.expense,0)/months.length);
        return renderSharedTrend(months,'月別の収支推移',`<div class="trend-summary"><span>全期間の月平均支出</span><strong>${yen(average)}</strong></div>`);
    }
    function renderSharedTrend(months,heading,footer='') {
        const highest=months.reduce((m,v)=>Math.max(m,v.income,v.expense),1000);
        const rough=highest/4,power=10**Math.floor(Math.log10(rough)),step=[1,2,2.5,5,10].map(x=>x*power).find(x=>x>=rough),max=step*4;
        const fmt=v=>v===0?'0':(v/10000).toLocaleString('ja-JP',{maximumFractionDigits:2})+'万';
        const val=v=>v>0&&v<1000?v.toLocaleString('ja-JP')+'円':(v/10000).toFixed(1)+'万';
        return `<section class="trend-card kb-graph-section"><h3>${heading}</h3><div class="monthly-chart-legend"><span><i class="monthly-income-color"></i>収入</span><span><i class="monthly-expense-color"></i>支出</span></div><div class="monthly-chart-layout"><div class="monthly-chart-axis">${Array.from({length:5},(_,i)=>`<span>${fmt(max-step*i)}</span>`).join('')}</div><div class="monthly-chart-scroll" tabindex="0" aria-label="月別収支グラフ"><div class="monthly-chart-columns">${months.map(v=>`<button type="button" class="monthly-chart-column" data-trend-month="${v.n}" data-income="${v.income}" data-expense="${v.expense}" aria-label="${Math.floor(v.n/12)}年${v.n%12+1}月 収入${yen(v.income)} 支出${yen(v.expense)}"><div class="kb-month-values"><span class="kb-income-value">${val(v.income)}</span><span class="kb-expense-value">${val(v.expense)}</span></div><div class="monthly-bar-area"><div class="monthly-bar monthly-income-color" style="height:${v.income/max*100}%"></div><div class="monthly-bar monthly-expense-color" style="height:${v.expense/max*100}%"></div></div><span class="monthly-chart-year">${v.n%12===0||v===months[0]?Math.floor(v.n/12)+"年":"&nbsp;"}</span><span class="monthly-chart-month">${v.n%12+1}月</span></button>`).join('')}</div></div></div><div class="monthly-chart-controls"><button type="button" data-trend-dir="-1" aria-label="過去へ">‹</button><span>左右にスライドして比較</span><button type="button" data-trend-dir="1" aria-label="現在へ">›</button></div><div class="monthly-chart-selected" aria-live="polite"></div>${footer}</section>`;
    }

    function bindRealTrend(scope="analysis", initialMonth=null){
        const card=pageArea.querySelector('.trend-card.kb-graph-section');if(!card)return;
        const scroll=card.querySelector('.monthly-chart-scroll');
        card.querySelectorAll('[data-trend-dir]').forEach(b=>b.onclick=()=>scroll.scrollBy({left:Number(b.dataset.trendDir)*scroll.clientWidth,behavior:'smooth'}));
        const buttons=[...card.querySelectorAll('[data-trend-month]')];
        function select(b){buttons.forEach(x=>{x.classList.toggle('current',x===b);x.setAttribute('aria-pressed',String(x===b));});const n=Number(b.dataset.trendMonth),a=Number(b.dataset.income),e=Number(b.dataset.expense);card.querySelector('.monthly-chart-selected').innerHTML=`<p class="monthly-selected-date">${Math.floor(n/12)}年${n%12+1}月</p><div class="monthly-selected-grid"><div><small>収入</small><strong class="kb-income-value">${yen(a)}</strong></div><div><small>支出</small><strong class="kb-expense-value">${yen(e)}</strong></div></div><div class="monthly-selected-balance"><span>収支</span><strong>${signedYen(a-e)}</strong></div>`;}
        buttons.forEach(b=>b.onclick=()=>select(b));const initial=buttons.find(b=>Number(b.dataset.trendMonth)===initialMonth)||buttons[buttons.length-1];if(initial)select(initial);
        requestAnimationFrame(()=>{scroll.scrollLeft=initialMonth===null?scroll.scrollWidth:Math.max(0,(initial?.offsetLeft||0)-scroll.clientWidth+ (initial?.offsetWidth||0));window.KakeiboChartScale?.mount(card, scope);});
    }

    // 前月比較
    let comparisonMonths=null;
    function renderRealComparison() {
        const prev=getPreviousMonth();
        const key=(y,m)=>String(y).padStart(4,'0')+'-'+String(m).padStart(2,'0');
        const [a,b]=comparisonMonths||[key(prev.year,prev.month),key(selectedYear,selectedMonth)];
        const totals=k=>{const map=new Map();for(const t of getTransactions())if(t.type==='支出'&&t.date.slice(0,7)===k){const c=t.category||'その他';map.set(c,(map.get(c)||0)+Number(t.amount));}return map;};
        const x=totals(a),y=totals(b),sum=m=>[...m.values()].reduce((v,n)=>v+n,0),aa=sum(x),bb=sum(y);
        const names=[...new Set([...x.keys(),...y.keys()])].sort((c,d)=>Math.abs((y.get(d)||0)-(x.get(d)||0))-Math.abs((y.get(c)||0)-(x.get(c)||0)));
        const peak=Math.max(1,...x.values(),...y.values());
        const rate=(u,v)=>u?((v-u)/u*100>0?'+':'')+((v-u)/u*100).toFixed(1)+'%': '—';
        return `<section class="comparison-card"><h3>月別支出の比較</h3><div class="f2-months"><label>基準月<input type="month" data-compare="0" value="${a}"></label><label>比較月<input type="month" data-compare="1" value="${b}"></label></div><div class="f2-total"><div><span>基準月</span><strong>${yen(aa)}</strong></div><div><span>比較月</span><strong>${yen(bb)}</strong></div><div><span>増減</span><strong>${signedYen(bb-aa)}（${rate(aa,bb)}）</strong></div></div><h3>カテゴリー別の増減</h3><p class="annual-note">上段：基準月 ／ 下段：比較月。基準月が0円の場合、増減率は — と表示します。</p>${names.map(n=>{const u=x.get(n)||0,v=y.get(n)||0,c=Master.color(n,'支出');return `<div class="f2-category"><div class="f2-cat-title"><span>${escapeHTML(n)}</span><strong>${signedYen(v-u)}（${rate(u,v)}）</strong></div><div class="f2-bar-row"><div class="f2-bar"><i style="width:${u/peak*100}%;background:${c};opacity:.45"></i></div><span>${yen(u)}</span></div><div class="f2-bar-row"><div class="f2-bar"><i style="width:${v/peak*100}%;background:${c}"></i></div><span>${yen(v)}</span></div></div>`;}).join('')||'<p>両月とも支出の記録はありません。</p>'}</section>`;
    }
    function bindComparison(){const inputs=[...pageArea.querySelectorAll('[data-compare]')];inputs.forEach(el=>el.onchange=()=>{if(inputs.every(i=>/^\d{4}-(0[1-9]|1[0-2])$/.test(i.value))){comparisonMonths=inputs.map(i=>i.value);renderRealAnalysis();}});}

    // 分析画面を更新
    // 支払方法別分析（カテゴリー円グラフとは独立）
    function renderPaymentAnalysis() {
        const totals = new Map();
        for (const item of getMonthlyTransactions(selectedYear, selectedMonth)) {
            if (item.type !== "支出") continue;
            const name = item.payment || "その他";
            totals.set(name, (totals.get(name) || 0) + item.amount);
        }
        const order = [...new Set([...Master.payments(), ...totals.keys()].sort((a,b)=>a.localeCompare(b,"ja")))];
        const palette = Theme.swatches().slice(1,-1);
        const rows = [...totals].map(([name,amount])=>({name,amount,color:palette[order.indexOf(name)%palette.length]})).sort((a,b)=>b.amount-a.amount);
        const total = rows.reduce((sum,r)=>sum+r.amount,0);
        if (!total) return '<p class="no-data">この月の支出はまだありません。</p>';
        let offset=0;
        const circumference=2*Math.PI*82;
        const arcs=rows.map((r,i)=>{
            const length=r.amount/total*circumference, gap=Math.min(7,length*.25);
            const html=`<circle data-payment-arc="${i}" cx="170" cy="120" r="82" fill="none" stroke="${r.color}" stroke-width="34" stroke-linecap="butt" stroke-dasharray="${length-gap} ${circumference-length+gap}" stroke-dashoffset="${-offset-gap/2}" transform="rotate(-90 170 120)"/>`;
            offset+=length; return html;
        }).join('');
        return `<div class="payment-analysis"><svg class="payment-donut" viewBox="0 0 340 240" role="img" aria-label="支払方法別支出の円グラフ">${arcs}<circle cx="170" cy="120" r="60" class="home-chart-inner"/><text x="170" y="94" class="home-chart-caption" data-payment-caption>支出合計</text><text x="170" y="120" class="home-chart-total" data-payment-total>${yen(total)}</text><text x="170" y="146" class="home-chart-english" data-payment-percent>TOTAL</text></svg><div class="category-list">${rows.map((r,i)=>`<button type="button" class="category-row payment-row" data-payment-index="${i}" data-name="${escapeHTML(r.name)}" data-amount="${r.amount}" data-percent="${(r.amount/total*100).toFixed(1)}" aria-pressed="false"><span class="category-dot" style="background:${r.color}"></span><span class="category-name">${escapeHTML(r.name)}</span><span class="category-percent">${(r.amount/total*100).toFixed(1)}%</span><span class="category-amount">${yen(r.amount)}</span></button>`).join('')}</div><svg class="payment-decoration" viewBox="0 0 340 20" aria-hidden="true"><path d="M0 10H161 M179 10H340 M170 5l4 5-4 5-4-5z" class="home-chart-line"/></svg></div>`;
    }
    function bindPaymentAnalysis() {
        const area=pageArea.querySelector('.payment-analysis'); if(!area)return;
        const buttons=[...area.querySelectorAll('[data-payment-index]')];
        const amount=area.querySelector('[data-payment-total]');
        const total=buttons.reduce((s,b)=>s+Number(b.dataset.amount),0);
        function fit(){amount.style.fontSize=Math.min(27, 180/Math.max(1,amount.textContent.length))+'px';}
        fit();
        buttons.forEach(b=>b.addEventListener('click',()=>{
            const active=b.getAttribute('aria-pressed')!=='true';
            buttons.forEach(x=>x.setAttribute('aria-pressed',String(active&&x===b)));
            area.querySelectorAll('[data-payment-arc]').forEach(x=>x.style.opacity=!active||x.dataset.paymentArc===b.dataset.paymentIndex?'1':'.25');
            const name=b.dataset.name;
            area.querySelector('[data-payment-caption]').textContent=active?(Array.from(name).length>10?Array.from(name).slice(0,9).join('')+'…':name):'支出合計';
            amount.textContent=yen(active?Number(b.dataset.amount):total);fit();
            area.querySelector('[data-payment-percent]').textContent=active?b.dataset.percent+'%':'TOTAL';
        }));
    }

    function renderRealAnalysis() {

        let body;

        if (analysisTab === "trend") {

            body = renderRealTrend();

        } else if (analysisTab === "payment") {

            body = renderPaymentAnalysis();

        } else if (analysisTab === "comparison") {

            body = renderRealComparison();

        } else {

            body = renderRealCategory();

        }

        pageArea.innerHTML = `
            <div class="analysis-page">

                <header class="analysis-header">
                    <h2>支出の分析</h2>
                    <p>Monthly spending report</p>
                </header>

                <div class="analysis-month real-month">

                    <button data-month="-1"
                            aria-label="前月">‹</button>

                    <span>${monthLabel()}</span>

                    <button data-month="1"
                            aria-label="翌月">›</button>

                </div>

                <div class="analysis-tabs">

                    ${[
                        ["category", "カテゴリ"],
                        ["trend", "推移"],
                        ["comparison", "比較"],
                        ["payment", "支払方法"]
                    ].map(([key, label]) => `
                        <button data-real-tab="${key}"
                            class="${
                                analysisTab === key
                                ? "selected" : ""
                            }">
                            ${label}
                        </button>
                    `).join("")}

                </div>

                <div class="analysis-body">
                    ${body}
                </div>

                <button type="button" class="annual-back analysis-report-link" data-open-report>年間レポートを見る ›</button>

            </div>
        `;

        bindPaymentAnalysis();
        bindRealTrend();
        bindComparison();
        pageArea.querySelector("[data-open-report]").onclick = () => openReport(2);
        pageArea.querySelectorAll("[data-real-tab]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    analysisTab = button.dataset.realTab;

                    renderRealAnalysis();

                });

            });

        pageArea.querySelectorAll("[data-month]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    changeMonth(Number(button.dataset.month));

                    renderRealAnalysis();

                });

            });

    }

    function safelyUpdate(callback) {

        try {
            callback();
        } catch (error) {
            console.error(error);
            KakeiboMessage.notify("保存データの集計に失敗しました。");
        }

    }

    document.addEventListener('kakeibo:month', event => {
        [selectedYear, selectedMonth] = event.detail;
        safelyUpdate(updateHome);
    });

    document.addEventListener('kakeibo:refresh', () => {
        safelyUpdate(updateHome);
        if(reportOpen) safelyUpdate(renderAnnualReport);
        else if(navButtons[2].classList.contains('active')) safelyUpdate(renderRealAnalysis);
    });

    // ホーム画面の月切り替え
    const monthButtons = document.querySelectorAll(
        ".month-selector button"
    );

    monthButtons[0].addEventListener("click", () => {

        changeMonth(-1);

    });

    monthButtons[1].addEventListener("click", () => {

        changeMonth(1);

    });

    // ホームに戻ったときに再集計
    navButtons[0].addEventListener("click", () => {

        safelyUpdate(updateHome);

    });

    // 分析画面を実データで表示
    navButtons[2].addEventListener("click", () => {

        analysisTab = "category";
        safelyUpdate(renderRealAnalysis);

    });

    let reportYear = selectedYear;
    let reportOpen = false;
    let reportOrigin = 0;
    function renderAnnualReport() {
        const items = getTransactions().filter(t => /^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.test(t.date) && Number(t.date.slice(0,4)) === reportYear);
        const months = Array.from({length:12},()=>({income:0,expense:0}));
        const cats=new Map(), payments=new Map();
        for(const t of items){
            const m=months[Number(t.date.slice(5,7))-1];
            if(t.type==='収入') m.income+=t.amount;
            if(t.type==='支出'){m.expense+=t.amount; for(const [map,key] of [[cats,t.category||'その他'],[payments,t.payment||'その他']]) map.set(key,(map.get(key)||0)+t.amount);}
        }
        const income=months.reduce((s,m)=>s+m.income,0), expense=months.reduce((s,m)=>s+m.expense,0);
        const today=new Date(), elapsed=reportYear<today.getFullYear()?12:reportYear===today.getFullYear()?today.getMonth()+1:0;
        const average=elapsed?yen(Math.round(months.slice(0,elapsed).reduce((s,m)=>s+m.expense,0)/elapsed)):'—';
        const palette=Theme.swatches().slice(1,-1);
        const ranking=(map,category)=>[...map].sort((a,b)=>b[1]-a[1]).map(([name,amount],i)=>`<div class="annual-rank"><span>${i+1}. ${escapeHTML(name)}</span><strong>${yen(amount)}</strong><small>${(amount/expense*100).toFixed(1)}%</small><div class="annual-track"><span style="width:${amount/expense*100}%;background:${category?Master.color(name,'支出'):palette[i%palette.length]}"></span></div></div>`).join('')||'<p>支出はありません。</p>';
        pageArea.innerHTML=`<header class="page-header"><h2>年間レポート</h2><p>Annual Report</p></header><div class="annual-year"><button type="button" data-annual="-1" aria-label="前年" ${reportYear<=1?'disabled':''}>‹</button><strong>${reportYear}年</strong><button type="button" data-annual="1" aria-label="翌年" ${reportYear>=9999?'disabled':''}>›</button></div><div class="annual-summary">${[['年間収入',yen(income)],['年間支出',yen(expense)],['年間収支',signedYen(income-expense)],['月平均支出',average]].map(([label,value])=>`<div class="annual-card"><small>${label}</small><strong>${value}</strong></div>`).join('')}</div>${renderSharedTrend(months.map((m,i)=>({...m,n:reportYear*12+i})),'年間収支の推移')}<section class="annual-card"><h3>カテゴリー別支出ランキング</h3>${ranking(cats,true)}</section><section class="annual-card"><h3>支払方法別集計</h3>${ranking(payments,false)}</section><section class="annual-card"><h3>年間貯蓄率</h3><strong class="annual-rate">${income?((income-expense)/income*100).toFixed(1)+'%':'—'}</strong><p class="annual-note">収支差額 ÷ 収入。実際の預金残高ではありません。</p><p class="annual-note">月平均は当年の経過月（今月を含む）、過去年は12か月で計算。未来月の取引は年間合計に含みます。</p></section><button type="button" class="annual-back">${reportOrigin===2?"分析に戻る":"ホームに戻る"}</button>`;
        bindRealTrend('annual',reportYear*12+(reportYear===today.getFullYear()?today.getMonth():11));
        pageArea.querySelectorAll('[data-annual]').forEach(b=>b.addEventListener('click',()=>{reportYear+=Number(b.dataset.annual);renderAnnualReport();}));
        pageArea.querySelector('.annual-back').addEventListener('click',()=>navButtons[reportOrigin].click());
    }
    navButtons.forEach(b=>b.addEventListener('click',()=>{reportOpen=false;},true));

    function openReport(origin) {
        reportOrigin=origin; reportOpen=true; reportYear=selectedYear;
        safelyUpdate(renderAnnualReport); window.scrollTo(0,0);
    }
    actionButtons[2].addEventListener("click", () => openReport(0));

    // 初期表示
    safelyUpdate(updateHome);

});
