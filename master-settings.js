
window.KbChoiceIcons=(()=>{const paths={"home": "M3 10l9-7 9 7v11h-6v-7H9v7H3Z", "food": "M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3q-5 8 0 10h3V3M20 13v8", "basket": "M3 9h18l-3 12H6ZM8 9l4-6 4 6M9 12v5M15 12v5", "train": "M4 6q0-3 3-3h10q3 0 3 3v9q0 3-3 3H7q-3 0-3-3ZM4 11h16M8 15h.1M16 15h.1M7 18l-3 3M17 18l3 3", "phone": "M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2ZM10 18h4", "bulb": "M9 18v-3a7 7 0 1 1 6 0v3ZM9 21h6", "shirt": "M8 3l4 3 4-3 6 5-4 4-2-2v11H8V10l-2 2-4-4Z", "medical": "M12 21C8 17 2 13 2 7a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-6 10-10 14ZM3 11h5l2-4 3 8 2-4h6", "game": "M7 7h10q4 0 5 9t-6 1H8q-7 8-6-1t5-9ZM6 12h5M8.5 9.5v5M16 11h.1M19 14h.1", "coffee": "M4 8h13v7q0 5-6 5t-7-5ZM17 9h2a3 3 0 0 1 0 6h-2M7 3v2M11 2v3", "gift": "M3 9h18v4H3ZM5 13v8h14v-8M12 9v12M12 9C2 9 5 0 9 4ZM12 9C22 9 19 0 15 4Z", "plane": "M3 13l7-3V3q2-3 4 0v7l7 3v3l-7-2v5l3 2v1l-5-1-5 1v-1l3-2v-5l-7 2Z", "book": "M12 5Q7 2 2 4v16q5-2 10 1 5-3 10-1V4q-5-2-10 1ZM12 5v16", "wallet": "M3 6h17v14H3ZM3 6l14-4v4M15 11h7v5h-7Z", "card": "M3 5h18v14H3ZM3 10h18M6 15h5", "paw": "M7 14q5-7 10 0t-5 6q-10 3-5-6ZM4 7a2 3 0 1 0 0 .1M10 4a2 3 0 1 0 0 .1M16 4a2 3 0 1 0 0 .1M21 8a2 3 0 1 0 0 .1", "scissors": "M6 6a3 3 0 1 0 0 .1M6 18a3 3 0 1 0 0 .1M8 8l13 13M8 16L21 3", "sport": "M3 8v8M6 5v14M18 5v14M21 8v8M6 12h12", "car": "M3 16v-5l3-6h12l3 6v5ZM3 11h18M5 16v3M19 16v3M7 13h.1M17 13h.1", "music": "M9 18V5l11-2v13M9 18c0 4-7 4-7 0s7-4 7 0ZM20 16c0 4-7 4-7 0s7-4 7 0Z", "star": "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z", "heart": "M12 21C9 18 2 14 2 8S9 1 12 7C15 1 22 2 22 8S15 18 12 21Z", "flower": "M12 8C5 0 1 10 8 12C0 16 8 24 12 16C16 24 24 16 16 12C23 10 19 0 12 8ZM12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4", "moon": "M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z", "sun": "M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2", "leaf": "M4 20C1 5 12 2 21 3C21 14 14 22 4 20ZM4 20L17 7", "cloud": "M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13 2 4 4 0 0 1 0 8Z", "bookmark": "M6 3h12v18l-6-4-6 4Z", "flag": "M5 22V3q7-4 14 0v11q-7-4-14 0", "sparkles": "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2ZM20 2v4M18 4h4", "smile": "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M7 14q5 6 10 0M8 9h.1M16 9h.1", "tag": "M3 3h9l9 9-9 9-9-9ZM7 7h.1"};const rules=[["home", "住居|家賃|住宅"], ["coffee", "カフェ|喫茶|コーヒー"], ["food", "食|ランチ|外食"], ["basket", "日用品|雑貨"], ["train", "交通|電車|鉄道"], ["phone", "通信|スマホ|携帯"], ["bulb", "光熱|電気|ガス|水道"], ["shirt", "衣服|服|ファッション"], ["medical", "医療|病院|薬"], ["game", "娯楽|ゲーム"], ["gift", "交際|贈|プレゼント"], ["plane", "旅行|航空"], ["book", "教育|書籍|学習"], ["wallet", "貯金|積立"], ["card", "固定費|カード"], ["paw", "ペット|犬|猫"], ["scissors", "美容|理容"], ["sport", "運動|ジム|スポーツ"], ["car", "車|ガソリン"], ["music", "趣味|音楽"]];const generic=Object.keys(paths).slice(20);function auto(name){const hit=rules.find(([k,r])=>new RegExp(r,'i').test(name));if(hit)return hit[0];let h=0;for(const c of name.normalize('NFKC'))h=(Math.imul(h,31)+c.codePointAt(0))>>>0;return generic[h%generic.length];}return {paths,auto,valid:k=>Object.hasOwn(paths,k)};})();
/* 保存後に現在の画面を復元（同じタブの一時保存） */
window.KakeiboView = (() => {
 const key = 'my-kakeibo-return-view';
 const month = el => { const m = el?.textContent.match(/(\d{4})年\s*(\d{1,2})月/); return m ? [Number(m[1]), Number(m[2])] : null; };
 const monthKey = 'my-kakeibo-selected-month';
 const valid = m => Array.isArray(m) && Number.isInteger(m[0]) && m[0]>=1000 && m[0]<=9999 && Number.isInteger(m[1]) && m[1]>=1 && m[1]<=12;
 let savedMonth = null;
 try { savedMonth = JSON.parse(localStorage.getItem(monthKey)||'null'); } catch(e) {}
 let pending = null;
 try { pending = JSON.parse(sessionStorage.getItem(key) || 'null'); sessionStorage.removeItem(key); } catch(e) {}
 const now = new Date();
 let selected = [pending?.sub && [1,3].includes(pending.page) ? pending.sub : pending?.home, savedMonth].find(valid) || [now.getFullYear(),now.getMonth()+1];
 function setMonth(year, month) {
   if (!valid([year,month])) return;
   selected = [year,month];
   try { localStorage.setItem(monthKey,JSON.stringify(selected)); } catch(e) { console.warn('選択月を保存できません',e); }
   document.dispatchEvent(new CustomEvent('kakeibo:month',{detail:[...selected]}));
 }
 function refresh(reason='data') {
   const scroll=window.scrollY;
   if(reason==='restore'){Theme.sync();Master.sync();ImageDesign.sync();}
   document.dispatchEvent(new CustomEvent('kakeibo:refresh',{detail:reason}));
   window.scrollTo(0,scroll);
 }
 function restore(){
   if(!pending)return;
   const d=pending; pending=null;
   const nav=document.querySelectorAll('.bottom-nav button');
   if(d.page>0 && nav[d.page])nav[d.page].click();
   const area=document.querySelector('.sub-page');
   if(d.page===2&&d.tab) [...area.querySelectorAll('[data-real-tab]')].find(b=>b.dataset.realTab===d.tab)?.click();
   if(d.page===4){for(const id of d.panels||[]){[...area.querySelectorAll('.master-toggle')].find(b=>b.getAttribute('aria-controls')===id)?.click();}if(d.target)[...area.querySelectorAll('.image-design-tabs [data-target]')].find(b=>b.dataset.target===d.target)?.click();}
   requestAnimationFrame(()=>window.scrollTo(0,d.scroll||0));
 }
 document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(restore));
 return {refresh,initialMonth:()=>[...selected],setMonth};
})();
/* テーマ設定：保存済み取引やカテゴリー設定は変更しない */
window.Theme = (() => {
 const key='my-kakeibo-dressup';
 const definitions={"F7F2E8": ["F7F2E8", "FAF5EA", "FFF5F8", "F8F4FC", "F7F7F4", "F7F9EF", "FCF7EC", "F2FAFF", "FFF3F4", "FFF3F5", "F2FAFC", "FBF4E9", "F7F7FC"], "FFFCF8": ["FFFCF8", "FEFCF9", "FFFCFD", "FDFCFE", "FDFDFC", "FDFDFA", "FEFDF9", "FBFEFF", "FFFBFC", "FFFCFC", "FCFEFE", "FEFCFA", "FDFDFE"], "CD98AC": ["CD98AC", "EDC2CA", "EF8EB9", "B89ADD", "8CAAC1", "96C298", "D6B494", "85BFE5", "D991AE", "E6A8BF", "A9D6E7", "D9B18D", "C8D0E8"], "EAC6D0": ["EAC6D0", "EEDCC5", "FFD4E4", "E6D6F5", "DCE3E8", "DDEBC7", "F1E1BC", "D6ECFA", "F3D0D8", "F4D0DB", "D5EDF5", "ECD5B7", "E2E5F3"], "69535B": ["69535B", "70554E", "914C70", "59416F", "354353", "45634B", "70583D", "3D6384", "80465F", "80576A", "466D7A", "795749", "596078"], "D8C8CC": ["D8C8CC", "D7C4B0", "EBBCCF", "CDBBDD", "BEC6CD", "C2D3B1", "DAC8A5", "BAD3E5", "DEB7C2", "F9E0E7", "E2F3F8", "F3E3CE", "EBEDF7"], "BFCEBB": ["BFCEBB", "BCD0AC", "FFE0AC", "B6C7E7", "C9BAD8", "E0C6A7", "B9CDE0", "DED0F3", "CDD8B7", "C6D6B9", "C2DED2", "C8BEA0", "B4CAD5"], "B8CEDE": ["B8CEDE", "EAD39E", "C8D9FA", "EAD5B3", "E1C5B1", "E8BEC7", "D9C5E4", "F0E4CC", "C8BCE5", "F3DFB8", "F2E5C7", "DBC3CD", "E6CDD9"], "D6C8E3": ["D6C8E3", "D2BCE8", "E2C1F4", "E5B5CC", "B6C8B1", "EBDDAB", "C9D3B3", "BECBF1", "EFC2AE", "D7C7E5", "87BFCB", "C98D80", "CBBBDD"], "AA91BE": ["AA91BE", "D2BCE8", "E2C1F4", "E5B5CC", "B6C8B1", "EBDDAB", "C9D3B3", "BECBF1", "EFC2AE", "D7C7E5", "87BFCB", "C98D80", "CBBBDD"], "91AA8C": ["91AA8C", "BCD0AC", "FFE0AC", "B6C7E7", "C9BAD8", "E0C6A7", "B9CDE0", "DED0F3", "CDD8B7", "C6D6B9", "C2DED2", "C8BEA0", "B4CAD5"], "8EABBF": ["8EABBF", "EAD39E", "C8D9FA", "EAD5B3", "E1C5B1", "E8BEC7", "D9C5E4", "F0E4CC", "C8BCE5", "F3DFB8", "F2E5C7", "DBC3CD", "E6CDD9"], "D9A8BA": ["D9A8BA", "DDA0B3", "FFC3B7", "D5AFD6", "D5C6B4", "B1DCD0", "E8C3BD", "B0DFDF", "D1AFD8", "E6A8BF", "A9D6E7", "D9B18D", "C8D0E8"], "B9A7D0": ["B9A7D0", "C6B0D6", "D8B3E4", "D4A7C1", "A7B8A6", "D7CE9F", "BEC4A5", "AFBFE4", "E2B3A5", "D7C7E5", "87BFCB", "C98D80", "CBBBDD"], "A0BACD": ["A0BACD", "DBC494", "C1C8E9", "D9C3AB", "CCB5A6", "D4B3B8", "CCB8D0", "DBD5C3", "BFAED5", "F3DFB8", "F2E5C7", "DBC3CD", "E6CDD9"], "A7B8A2": ["A7B8A2", "B3C1A1", "F2CEA5", "ABB7D9", "B7ACC8", "CDBA9C", "B0BFCC", "CBC3E6", "C4C6AC", "C6D6B9", "C2DED2", "C8BEA0", "B4CAD5"], "A28B95": ["A28B95", "C0A38D", "DC96B6", "AD95C7", "91A3B4", "9CB78D", "C1A677", "8FB8D3", "CC91A6", "E6A8BF", "A9D6E7", "D9B18D", "C8D0E8"], "B8A7A1": ["B8A7A1", "DFC2A5", "F9B3D1", "CEB6E9", "B5C9DA", "BED8A7", "E1C48E", "AFD9F2", "E9AEC2", "F4D0DB", "D5EDF5", "ECD5B7", "E2E5F3"], "CEC5B5": ["CEC5B5", "EEDCC5", "FFD4E4", "E6D6F5", "DCE3E8", "DDEBC7", "F1E1BC", "D6ECFA", "F3D0D8", "F4D0DB", "D5EDF5", "ECD5B7", "E2E5F3"], "E8E1DC": ["E8E1DC", "F5EBDB", "FFE8F0", "F1E8F9", "ECEFEF", "EDF3DF", "F8EED9", "E7F4FD", "FAE5E9", "F9E0E7", "E2F3F8", "F3E3CE", "EBEDF7"], "E8E2D8": ["E8E2D8", "EEE7DC", "F5E6EC", "EAE4EF", "E6E7E6", "E7ECE0", "EFE9DC", "E2ECF4", "F4E3E7", "F9E0E7", "E2F3F8", "F3E3CE", "EBEDF7"], "E9DFE0": ["E9DFE0", "F4E8D8", "FFE4EE", "EFE5F8", "EAEDEE", "EAF2DB", "F6ECD4", "E4F3FC", "F9E2E6", "F9E0E7", "E2F3F8", "F3E3CE", "EBEDF7"], "E7DFF0": ["E7DFF0", "ECE1E9", "F5E3F7", "F1DEEB", "E0E7DD", "F3EFD7", "EAEAD8", "E0EAFA", "F9E2DC", "F9E0E7", "E2F3F8", "F3E3CE", "EBEDF7"], "E7EDE3": ["E7EDE3", "E4E8D4", "FFEEDD", "E1E4F5", "E7E2EA", "EFE7D6", "E5E8E8", "EBEBFB", "EEEADF", "F9E0E7", "E2F3F8", "F3E3CE", "EBEDF7"], "F0EAF5": ["F0EAF5", "F2EAEA", "F9EBF7", "F4E7F2", "EAEEE7", "F5F3E1", "F2F0E1", "E8F1FC", "FCE9E6", "F9E0E7", "E2F3F8", "F3E3CE", "EBEDF7"], "F1E6EA": ["F1E6EA", "F5EAD9", "FFE6EF", "F0E6F9", "EBEEEF", "EBF3DD", "F7EDD6", "E5F4FD", "FAE3E7", "F9E0E7", "E2F3F8", "F3E3CE", "EBEDF7"], "F5E4EB": ["F5E4EB", "F1DCDA", "FFE6E4", "EEDFF1", "EDE8E1", "E2F0E6", "F6E7DE", "DEF2F5", "F1DFEC", "F9E0E7", "E2F3F8", "F3E3CE", "EBEDF7"], "FAF7F0": ["FAF7F0", "FCF9F2", "FFF9FB", "FBF8FD", "FAFAF8", "FAFBF5", "FDFAF4", "F7FCFF", "FFF8F8", "FFFCFC", "FCFEFE", "FEFCFA", "FDFDFE"], "46343D": ["46343D", "70554E", "914C70", "59416F", "354353", "45634B", "70583D", "3D6384", "80465F", "80576A", "466D7A", "795749", "596078"], "526B50": ["526B50", "5C7A5F", "747F5F", "5A7673", "61726E", "69765D", "5B7871", "687A78", "627C62", "526B50", "526B50", "526B50", "526B50"], "78636B": ["78636B", "70554E", "914C70", "59416F", "354353", "45634B", "70583D", "3D6384", "80465F", "80576A", "466D7A", "795749", "596078"], "79566A": ["79566A", "70554E", "914C70", "59416F", "354353", "45634B", "70583D", "3D6384", "80465F", "80576A", "466D7A", "795749", "596078"], "82957F": ["82957F", "9A9982", "CE9D91", "8C8BB1", "86849C", "9A997E", "989897", "969FC1", "AA968F", "C6D6B9", "C2DED2", "C8BEA0", "B4CAD5"], "926C89": ["926C89", "927984", "AD759E", "8A6A90", "627274", "7F8E6D", "8F8366", "6A87AA", "A7717B", "80576A", "466D7A", "795749", "596078"], "9A858E": ["9A858E", "9C8478", "B87C99", "8A759E", "6F7B87", "7A9376", "9D8869", "7393AD", "A87689", "80576A", "466D7A", "795749", "596078"], "9C4F68": ["9C4F68", "9C4F68", "9C4F68", "9C4F68", "9C4F68", "9C4F68", "9C4F68", "9C4F68", "9C4F68", "9C4F68", "9C4F68", "9C4F68", "9C4F68"], "9D657D": ["9D657D", "9C7B79", "B2638A", "7A6096", "53677A", "618466", "94785B", "5683A6", "9F607B", "80576A", "466D7A", "795749", "596078"], "B8A8AD": ["B8A8AD", "BCA695", "D39EB6", "AE9ABF", "99A3AC", "A0B595", "BDAA89", "99B5CB", "C599A8", "F4D0DB", "D5EDF5", "ECD5B7", "E2E5F3"]};
 const themes=window.KbThemeConfig?.themes ?? [{"id": "mellow", "name": "Mellow", "ja": "メロウ", "swatches": ["#F7F2E8", "#EAC6D0", "#CD98AC", "#D6C8E3", "#BFCEBB", "#B8CEDE", "#69535B"]}, {"id": "feminine", "name": "Feminine", "ja": "フェミニン", "swatches": ["#FAF5EA", "#EEDCC5", "#DFC2A5", "#EDC2CA", "#DDA0B3", "#D2BCE8", "#BCD0AC", "#EAD39E", "#70554E"]}, {"id": "cute", "name": "Cute", "ja": "キュート", "swatches": ["#FFF5F8", "#FFD4E4", "#F9B3D1", "#EF8EB9", "#FFC3B7", "#E2C1F4", "#FFE0AC", "#C8D9FA", "#914C70"]}, {"id": "elegant", "name": "Elegant", "ja": "エレガント", "swatches": ["#F8F4FC", "#E6D6F5", "#CEB6E9", "#B89ADD", "#D5AFD6", "#E5B5CC", "#B6C7E7", "#EAD5B3", "#59416F"]}, {"id": "chic-modern", "name": "Chic Modern", "ja": "シックモダン", "swatches": ["#F7F7F4", "#DCE3E8", "#B5C9DA", "#8CAAC1", "#D5C6B4", "#B6C8B1", "#C9BAD8", "#E1C5B1", "#354353"]}, {"id": "botanical", "name": "Botanical", "ja": "ボタニカル", "swatches": ["#F7F9EF", "#DDEBC7", "#BED8A7", "#96C298", "#B1DCD0", "#EBDDAB", "#E0C6A7", "#E8BEC7", "#45634B"]}, {"id": "french-classic", "name": "French Classic", "ja": "フレンチクラシック", "swatches": ["#FCF7EC", "#F1E1BC", "#E1C48E", "#D6B494", "#E8C3BD", "#C9D3B3", "#B9CDE0", "#D9C5E4", "#70583D"]}, {"id": "pure-blue", "name": "Pure Blue", "ja": "ピュアブルー", "swatches": ["#F2FAFF", "#D6ECFA", "#AFD9F2", "#85BFE5", "#B0DFDF", "#BECBF1", "#DED0F3", "#F0E4CC", "#3D6384"]}, {"id": "romantic-rose", "name": "Romantic Rose", "ja": "ロマンティックローズ", "swatches": ["#FFF3F4", "#F3D0D8", "#E9AEC2", "#D991AE", "#D1AFD8", "#EFC2AE", "#CDD8B7", "#C8BCE5", "#80465F"]}, {"id": "spring", "name": "Spring", "ja": "春・桜", "swatches": ["#FFF3F5", "#F4D0DB", "#E6A8BF", "#D7C7E5", "#C6D6B9", "#F3DFB8", "#80576A"]}, {"id": "summer", "name": "Summer", "ja": "夏・涼風", "swatches": ["#F2FAFC", "#D5EDF5", "#A9D6E7", "#87BFCB", "#C2DED2", "#F2E5C7", "#466D7A"]}, {"id": "autumn", "name": "Autumn", "ja": "秋・紅葉", "swatches": ["#FBF4E9", "#ECD5B7", "#D9B18D", "#C98D80", "#C8BEA0", "#DBC3CD", "#795749"]}, {"id": "winter", "name": "Winter", "ja": "冬・雪", "swatches": ["#F7F7FC", "#E2E5F3", "#C8D0E8", "#CBBBDD", "#B4CAD5", "#E6CDD9", "#596078"]}];
 const autoKey='my-kakeibo-season-auto';
 const auto=()=>localStorage.getItem(autoKey)==='1';
 const seasonal=()=>{const m=new Date().getMonth()+1;return m>=3&&m<=5?'spring':m>=6&&m<=8?'summer':m>=9&&m<=11?'autumn':'winter';};
 const resolve=()=>window.KbThemeConfig ? window.KbThemeConfig.resolve() : Math.max(0,themes.findIndex(t=>t.id===(auto()?seasonal():localStorage.getItem(key))));
 let index=resolve();
 function color(c){const role={'526B50':'income-text','9C4F68':'expense-text'}[c.slice(1).toUpperCase()];if(role){const v=document.documentElement.style.getPropertyValue('--kb-role-'+role);if(v)return v;}return definitions[c.slice(1).toUpperCase()]?.[index] ? '#'+definitions[c.slice(1).toUpperCase()][index] : c;}
 function apply(){
  const p=themes[index].swatches, root=document.documentElement.style;
  window.KbThemeConfig?.paint(index);
  const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
  const mix=(a,b,t)=>'#'+rgb(a).map((v,i)=>Math.round(v*(1-t)+rgb(b)[i]*t).toString(16).padStart(2,'0')).join('');
  const lum=c=>rgb(c).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
  const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
  const ink=p.at(-1), white='#FFFFFF', black='#000000';
  const shade=(c,bgs,target=4.5)=>{for(let i=0;i<=100;i++){const v=mix(c,black,i/100);if(bgs.every(b=>ratio(v,b)>=target))return v;}return black;};
  const pairs=[[4,2],[6,4],[5,3],[6,5],[3,4],[4,7],[6,4],[3,7],[7,3],[4,2],[3,5],[4,3],[4,5]];
  const [ii,ei]=p.length===9?[6,4]:pairs[index], income=p[ii], expense=p[ei];
  const dangerBg=mix(expense,white,.82), warningBg=mix(p.at(-2),white,.80);
  const roles={card:mix(p[0],white,.72),surface:p[1],soft:mix(p[2],white,.30),primary:p[2],ink,accent:p[3],action:p[3],goal:p.length===9?p[5]:p[4],data:p.length===9?p[6]:p[4],report:p.length===9?p[7]:p[5],income,expense,'income-text':shade(income,[p[0],white]),'expense-text':shade(expense,[p[0],white]),'danger-bg':dangerBg,'danger-ink':shade(expense,[dangerBg,p[0],white]),'warning-bg':warningBg,'warning-ink':shade(p.at(-2),[warningBg,p[0],white])};
  for(const [k,v] of Object.entries(roles))root.setProperty('--kb-role-'+k,v);
  for(const k of Object.keys(definitions)){const c=color('#'+k), prop='--theme-'+k.toLowerCase();root.setProperty(prop,c);root.setProperty(prop+'-rgb',rgb(c).join(', '));}
 }

 apply();
 function mount(anchor){const section=document.createElement('section');section.className='dressup-section';section.innerHTML=`<h3 class="budget-section-title">デザイン管理</h3><div class="settings-card master-accordion"><button type="button" class="settings-item master-toggle" aria-expanded="false" aria-controls="dressup-panel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4c-1-1 0-2 2-2h2a3 3 0 0 0 3-3 9 9 0 0 0-9-9Z"/><circle cx="7" cy="10" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="8" r="1"/></svg><span>デザイン着せ替え<small>現在：${themes[index].ja}</small></span><b class="master-arrow" aria-hidden="true">›</b></button><div id="dressup-panel" hidden><p class="budget-help">気分に合わせて、私らしい家計簿に。</p><label class="budget-help" style="display:flex;align-items:center;gap:8px;padding:12px 0"><input type="checkbox" id="season-auto" ${auto()?'checked':''}> 季節に合わせて自動着せ替え</label><p class="budget-help">春3〜5月・夏6〜8月・秋9〜11月・冬12〜2月。手動選択で自動設定はOFFになります。</p><div class="dressup-grid"></div></div></div>`;anchor.after(section);const toggle=section.querySelector('.master-toggle'),panel=section.querySelector('#dressup-panel');toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));};section.querySelector('#season-auto').onchange=e=>{localStorage.setItem(autoKey,e.target.checked?'1':'0');index=resolve();apply();window.KakeiboView.refresh("theme");};for(const [i,t] of themes.entries()){const b=document.createElement('button');b.type='button';b.className='dressup-tile';b.setAttribute('aria-pressed',String(i===index));b.innerHTML=`<div class="dressup-preview" style="background:${t.swatches[0]};color:${t.swatches.at(-1)}"><small>My Kakeibo</small><div class="dressup-sample">¥0</div><div class="dressup-swatches">${t.swatches.map(c=>`<i style="background:${c}"></i>`).join('')}</div></div><span>${t.ja}</span><small>${t.name}${i===index?' ✓':''}</small>`;b.onclick=()=>{localStorage.setItem(key,t.id);localStorage.setItem(autoKey,'0');index=i;apply();window.KakeiboView.refresh("theme");};section.querySelector('.dressup-grid').append(b);}}
 function checkSeason(){const next=resolve();if(next!==index){index=next;apply();window.KakeiboView.refresh('theme');}}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkSeason();});window.addEventListener('focus',checkSeason);setInterval(checkSeason,60000);
 return {color,mount,auto,sync:()=>{index=resolve();apply();},swatches:()=>[...themes[index].swatches]};
})();
/* 予算の警告色は文字専用色への変換を行わない */
window.KbBudgetStatus = (rate, normal) => {
    const palette = Theme.swatches();
    const fallback = palette[2];
    const base = typeof normal === 'string' && /^#[0-9a-f]{6}$/i.test(normal) && normal.toLowerCase() !== palette.at(-1).toLowerCase() ? normal : fallback;
    const percent = rate > 100 && rate < 101 ? '100%超' : Math.floor(Math.max(0,rate)) + '%';
    if (rate >= 140) return {color:'#B34E70',label:'▲ 大幅な予算超過',percent};
    if (rate > 100) return {color:'#CA718B',label:'▲ 予算超過',percent};
    if (rate >= 100) return {color:'#DDB35E',label:'! 予算到達',percent};
    if (rate >= 90) return {color:'#DDB35E',label:'! 残りわずか',percent};
    return {color:base,label:'',percent};
};
/* Shared progress layout */
window.KbProgress = (rate, status) => {
    const width = Math.min(100,Number.isFinite(rate)?Math.max(0,rate):0);
    return `<div class="kb-progress"><div class="kb-progress-track"><div class="kb-progress-fill" style="width:${width}%;background:${status.color}"></div></div><div class="kb-progress-caption">${status.label ? `<span>${status.label}</span>` : ''}<span class="kb-progress-percent">${status.percent}</span></div></div>`;
};
window.KbSavingsProgress = rate => KbProgress(rate, {color:'var(--kb-role-goal)',label:rate>=100?'✓ 目標達成':'',percent:(Number.isFinite(rate)?Math.max(0,rate):0).toFixed(1)+'%'});
/* 共通カテゴリー・支払方法管理 */
window.Master = (() => {
    const key = 'my-kakeibo-master';
    const tk = 'my-kakeibo-transactions', bk = 'my-kakeibo-budgets';
    const palette = ['#CD98AC','#AA91BE','#91AA8C','#8EABBF','#D9A8BA','#B9A7D0','#A0BACD','#A7B8A2','#A28B95','#B8A7A1'];
    const defaults = () => ({
        expense: ['食費','交際費','日用品','交通費','衣服・美容','趣味・娯楽','医療費','通信費','住居費','その他'].map((name,i)=>({name,color:palette[i]})),
        income: ['給与','副収入','その他'].map((name,i)=>({name,color:[palette[5],palette[6],palette[9]][i]})),
        payments: ['現金','PayPay','クレジットカード','銀行振込','電子マネー','その他']
    });
    const read = (k,f) => JSON.parse(localStorage.getItem(k) ?? JSON.stringify(f));
    const escape = v => String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const validName = n => typeof n === 'string' && n.trim() === n && n.length > 0 && Array.from(n).length <= 40 && !/[\u0000-\u001f\u007f]/.test(n) && !['__proto__','constructor','prototype','未配分予算'].includes(n);
    const validColor = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c);
    const group = type => type === '収入' ? 'income' : 'expense';
    function validate(m) {
        if (!m || !['expense','income','payments'].every(k=>Array.isArray(m[k]))) throw Error('カテゴリー設定が不正です。');
        for (const k of ['expense','income']) {
            if (!m[k].every(v=>v && validName(v.name) && validColor(v.color)) || new Set(m[k].map(v=>v.name)).size !== m[k].length) throw Error('カテゴリー設定が不正です。');
            if (!m[k].some(v=>v.name==='その他')) throw Error('その他カテゴリーが必要です。');
        }
        if (!m.payments.every(validName) || new Set(m.payments).size !== m.payments.length || !m.payments.includes('PayPay') || !m.payments.includes('その他')) throw Error('支払方法設定が不正です。');
        return m;
    }
    function prepareBackup(data) {
        const m = data.master === undefined ? defaults() : validate(structuredClone(data.master));
        function add(k,n) { if(validName(n) && !m[k].some(v=>v.name===n)) m[k].push({name:n,color:palette[m[k].length%palette.length]}); }
        for(const t of data.transactions || []) {
            add(group(t.type),t.category);
            if(validName(t.payment) && !m.payments.includes(t.payment)) m.payments.push(t.payment);
        }
        for(const b of Object.values(data.budgets || {})) for(const n of Object.keys(b.categories || {})) add('expense',n);
        return m;
    }
    // 旧テーマの既定色だけを新テーマに移行する（初回のみ）
    const themeKey = 'my-kakeibo-theme-v2';
    const oldPalette = ['#C98F96', '#DFC0B0', '#C3AFCB', '#D5AB91', '#D6A9BB', '#A9B6A0', '#A6B9C8', '#C5B7A2', '#BAA5A0', '#C8B9AF'];
    if (!localStorage.getItem(themeKey)) {
        const saved = read(key, null);
        if (saved) {
            const next = validate(structuredClone(saved));
            const d = defaults();
            for (const k of ['expense','income']) {
                for (const v of next[k]) {
                    const index = d[k].findIndex(x=>x.name===v.name);
                    const oldIndex = k==='expense' ? index : [5,6,9][index];
                    if (index>=0 && v.color.toUpperCase()===oldPalette[oldIndex]) v.color=d[k][index].color;
                }
            }
            localStorage.setItem(key, JSON.stringify(next));
        }
        localStorage.setItem(themeKey,'1');
    }
    let state = prepareBackup({master:read(key,defaults()),transactions:read(tk,[]),budgets:read(bk,{})});
    function commit(next,tx,budgets,extras=[]) {
        validate(next);
        const entries = [[key,next],[tk,tx],[bk,budgets],...extras];
        const old = entries.map(([k])=>[k,localStorage.getItem(k)]);
        try { for(const [k,v] of entries) localStorage.setItem(k,JSON.stringify(v)); }
        catch(e) { for(const [k,v] of old) { if(v===null) localStorage.removeItem(k); else localStorage.setItem(k,v); } throw e; }
        state=next;
        window.KakeiboView.refresh("master");
    }
    function color(name,type='支出') { const c=state[group(type)].find(v=>v.name===name)?.color || '#B8A7A1'; const d=defaults()[group(type)].find(v=>v.name===name); return d && c.toUpperCase()===d.color.toUpperCase() ? Theme.color(c) : c; }
    function light(name) { const c=color(name); const fixed = {'#CD98AC': '#EAC6D0', '#AA91BE': '#D6C8E3', '#91AA8C': '#BFCEBB', '#8EABBF': '#B8CEDE', '#D9A8BA': '#F0DDE4', '#B9A7D0': '#E7DFF0', '#A0BACD': '#DCE7EF', '#A7B8A2': '#DEE7DA', '#A28B95': '#DCD0D6', '#B8A7A1': '#E7DEDA'}; if(fixed[c.toUpperCase()]) return fixed[c.toUpperCase()]; return '#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*.42+255*.58).toString(16).padStart(2,'0')).join(''); }
    function mount(area) {
        const root=document.createElement('section'); root.className='master-settings';
        const anchor=area.querySelector('.settings-profile');
        root.innerHTML = '<h3 class="budget-section-title master-section-title">カテゴリー・支払方法管理</h3><div class="settings-card master-accordion"></div>';
        anchor.after(root);
        Theme.mount(anchor);
        ImageDesign.mount(area);
        const accordion = root.querySelector('.master-accordion');
        const panels = [];
        const icons = {expense:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',income:'<circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/>',payments:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>'};
        for(const [k,title] of [['expense','支出カテゴリー'],['income','収入カテゴリー'],['payments','支払方法']]) {
            const item = document.createElement('div');
            item.className = 'master-accordion-item';
            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'settings-item master-toggle';
            toggle.setAttribute('aria-expanded','false');
            toggle.setAttribute('aria-controls','master-panel-'+k);
            toggle.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[k]}</svg><span>${title}管理<small>${title}の追加・編集・削除</small></span><b class="master-arrow" aria-hidden="true">›</b>`;
            const card=document.createElement('section');
            card.className='master-card';
            card.id='master-panel-'+k;
            card.hidden=true;
            item.append(toggle,card);
            accordion.append(item);
            panels.push({toggle,card});
            toggle.addEventListener('click',()=>{
                const open=card.hidden;
                for(const panel of panels){
                    const active=open && panel.card===card;
                    panel.card.hidden=!active;
                    panel.toggle.setAttribute('aria-expanded',String(active));
                }
            });
            const isPay=k==='payments';
            const swatches=Theme.swatches().slice(0,-1);
            const initialColor=Theme.color('#CD98AC');
            const list=state[k];
            card.innerHTML=`<h3>${title}管理</h3><div class="master-list"></div><form class="master-form"><label>名称<input name="name" required maxlength="40" placeholder="名称を入力"></label>${isPay?'':`<div class="master-color-field"><span>カラー</span><div class="master-palette" style="--swatch-count:${swatches.length}">${swatches.map((c,i)=>`<button type="button" class="master-swatch" data-color="${c}" style="background:${c}" aria-label="テーマカラー ${i+1} ${c}" aria-pressed="false"></button>`).join('')}</div><div class="master-color-meta"><label class="master-color-adjust"><i></i>カラーを微調整<input name="color" type="color" value="${initialColor}" aria-label="カラー"></label><small class="master-color-code"></small></div></div>`}<button class="save-transaction" type="submit">＋ 追加する</button><button type="button" class="master-cancel" hidden>編集をキャンセル</button></form>`;
            const form=card.querySelector('form'), nameInput=form.elements.namedItem('name'), colorInput=form.elements.namedItem('color'), cancel=card.querySelector('.master-cancel');
            let editing=-1;
            let colorTouched=false;
            function syncColor(){if(!colorInput)return;card.querySelector('.master-color-code').textContent=colorInput.value.toUpperCase();card.querySelector('.master-color-adjust i').style.background=colorInput.value;card.querySelectorAll('.master-swatch').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color.toLowerCase()===colorInput.value.toLowerCase())));}
            if(colorInput){syncColor();colorInput.addEventListener('input',()=>{colorTouched=true;syncColor();});colorInput.addEventListener('change',()=>{colorTouched=true;syncColor();});card.querySelectorAll('.master-swatch').forEach(b=>b.onclick=()=>{colorInput.value=b.dataset.color;colorTouched=true;syncColor();try{if(typeof colorInput.showPicker==='function')colorInput.showPicker();else colorInput.click();}catch(e){colorInput.click();}});}
            const locked=n=>n==='その他'||(isPay&&n==='PayPay')||(!isPay&&k==='expense'&&defaults().expense.some(v=>v.name===n));
            list.forEach((v,i)=>{
                const n=isPay?v:v.name; const row=document.createElement('div'); row.className='master-row';
                row.innerHTML=`${isPay?'':`<i style="background:${color(n,k==='income'?'収入':'支出')}"></i>`}<span>${escape(n)}</span><button type="button" class="master-edit">編集</button><button type="button" class="master-delete">削除</button>`;
                card.querySelector('.master-list').append(row);
                const edit=row.querySelector('.master-edit'), del=row.querySelector('.master-delete');
                edit.disabled=isPay&&locked(n); del.disabled=locked(n);
                edit.onclick=()=>{editing=i;nameInput.value=n;nameInput.readOnly=locked(n);if(colorInput){colorInput.value=color(n,k==='income'?'収入':'支出');colorTouched=false;syncColor();}form.querySelector('[type=submit]').textContent='変更を保存';cancel.hidden=false;nameInput.focus();};
                del.onclick=async ()=>{try {const tx=read(tk,[]), budgets=read(bk,{}); const related=[...read("my-kakeibo-recurring",[]),...read("my-kakeibo-trash",[]).map(e=>e.item)]; const used=[...tx,...related].some(t=>isPay?t.payment===n:t.type===(k==='income'?'収入':'支出')&&t.category===n)|| (k==='expense'&&Object.values(budgets).some(b=>Number(b.categories?.[n])>0)); if(used) return KakeiboMessage.notify('取引または予算で使用中のため削除できません。'); if(!await KakeiboMessage.confirm(n+'を削除しますか？'))return; if(JSON.stringify(tx)!==JSON.stringify(read(tk,[]))||JSON.stringify(budgets)!==JSON.stringify(read(bk,{}))||JSON.stringify(state)!==JSON.stringify(read(key,state)))throw Error("データが変更されました。画面を開き直してください。"); const next=structuredClone(state);next[k].splice(i,1);if(k==='expense')for(const b of Object.values(budgets))delete b.categories[n];commit(next,tx,budgets);}catch(e){KakeiboMessage.notify(e.message);}};
            });
            cancel.onclick=()=>{editing=-1;form.reset();colorTouched=false;syncColor();nameInput.readOnly=false;cancel.hidden=true;form.querySelector('[type=submit]').textContent='＋ 追加する';};
            form.onsubmit=e=>{e.preventDefault();try {const n=nameInput.value.trim();if(!validName(n))throw Error('名称を確認してください（40文字以内・予約名不可）。');if(list.some((v,i)=>i!==editing&&(isPay?v:v.name)===n))throw Error('同じ名称が登録されています。');const next=structuredClone(state),tx=read(tk,[]),budgets=read(bk,{});const extras=[]; const value=isPay?n:{name:n,color:editing>=0&&!colorTouched?list[editing].color:colorInput.value,icon:editing>=0&&KbChoiceIcons.valid(list[editing].icon)?list[editing].icon:KbChoiceIcons.auto(n)};if(editing<0)next[k].push(value);else {const old=isPay?list[editing]:list[editing].name;if(old!==n){if(locked(old))throw Error('固定項目の名称は変更できません。');const recurring=read("my-kakeibo-recurring",[]),trash=read("my-kakeibo-trash",[]); extras.push(["my-kakeibo-recurring",recurring],["my-kakeibo-trash",trash]); for(const t of [...tx,...recurring,...trash.map(e=>e.item)]){if(isPay&&t.payment===old)t.payment=n;else if(!isPay&&t.type===(k==='income'?'収入':'支出')&&t.category===old)t.category=n;}if(k==='expense')for(const b of Object.values(budgets)){if(Object.hasOwn(b.categories,old)){if(Object.hasOwn(b.categories,n))throw Error('同名の予算が存在します。');b.categories[n]=b.categories[old];delete b.categories[old];}}}next[k][editing]=value;}commit(next,tx,budgets,extras);}catch(err){KakeiboMessage.notify(err.message);}};
        }
    }
    function addItem(type,name,color,icon){name=name.trim();if(!validName(name))throw Error("名称を確認してください。");const next=prepareBackup({master:read(key,state),transactions:read(tk,[]),budgets:read(bk,{})});const k=type==="payment"?"payments":group(type);if(next[k].some(v=>(k==="payments"?v:v.name)===name))throw Error("同じ名称が登録されています。");if(k!=="payments"&&!validColor(color))throw Error("カラーを確認してください。");next[k].push(k==="payments"?name:{name,color,icon:KbChoiceIcons.valid(icon)?icon:KbChoiceIcons.auto(name)});commit(next,read(tk,[]),read(bk,{}));return name;}
    return {icon:(name,type)=>state[group(type)].find(v=>v.name===name)?.icon,addItem,key,validName,escape,prepareBackup,sync:()=>{state=prepareBackup({master:read(key,defaults()),transactions:read(tk,[]),budgets:read(bk,{})});},export:()=>structuredClone(state),names:type=>state[group(type)].map(v=>v.name),payments:()=>[...state.payments],color,light,mount};
})();

// メイン画像管理（端末内に保存）
const ImageDesign = (() => {
 const key='my-kakeibo-image-design-v1';
 const defaults=()=>({src:'',zoom:100,x:65,y:50,opacity:75,fade:65,blur:0});
 let saved={}; try {saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){}
 const get=t=>({...defaults(),...saved[t]});
 function paint(el,d){if(!el)return;el.classList.add('custom-main-image');el.style.setProperty('--main-picture',`url("${d.cropped||d.src||'images/hero-flower.png'}")`);for(const [k,v] of Object.entries({zoom:d.cropped?1:d.zoom/100,x:d.cropped?'50%':d.x+'%',y:d.cropped?'50%':d.y+'%',opacity:d.opacity/100,fade:(100-d.fade)+'%',blur:d.blur+'px'}))el.style.setProperty('--main-'+k,v);}
 function apply(){for(const [t,sel] of [['home','.hero'],['settings','.settings-profile']]){const el=document.querySelector(sel);if(!el)continue;if(saved[t])paint(el,get(t));else el.classList.remove('custom-main-image');}}
 function mount(area){const section=area.querySelector('.dressup-section');if(!section)return;const card=section.querySelector('.settings-card');const item=document.createElement('div');item.className='image-design-item';item.innerHTML=`<button type="button" class="settings-item master-toggle" aria-expanded="false" aria-controls="image-design-panel"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="2"/><path d="m3 17 6-6 4 4 3-3 5 5"/></svg><span>メイン画像管理<small>画像の変更・表示位置の調整</small></span><b class="master-arrow">›</b></button><div id="image-design-panel" hidden><div class="image-design-tabs"><button type="button" data-target="home">ホーム画面</button><button type="button" data-target="settings">設定画面</button></div><div class="image-design-preview"><div><em>My Kakeibo</em><small>わたしの家計簿</small><div class="image-design-sample">今月の支出<br><strong>¥0</strong></div></div></div><label class="image-design-upload">画像を選択する<input type="file" accept="image/jpeg,image/png,image/webp"></label><p class="budget-help">JPG・PNG・WebP（20MB以下）</p><button type="button" class="image-crop-open">画像を直接編集する</button><div class="image-design-sliders"></div><button type="button" class="save-transaction image-design-save">画像設定を保存する</button><button type="button" class="image-design-reset">初期設定に戻す</button></div>`;card.append(item);
 const toggle=item.querySelector('.master-toggle'),panel=item.querySelector('#image-design-panel'),preview=item.querySelector('.image-design-preview'),file=item.querySelector('input[type=file]');let target='home',draft={home:get('home'),settings:get('settings')},revision=0;
 const fields=[['opacity','画像の不透明度',0,100,'%'],['fade','背景へのなじませ方',0,100,'%'],['blur','ぼかし',0,20,'px']];
 function render(){paint(preview,draft[target]);preview.classList.toggle('settings-preview',target==='settings');item.querySelectorAll('[data-target]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.target===target)));for(const [k,n,min,max,unit] of fields){const input=item.querySelector('[data-field='+k+']');input.value=draft[target][k];input.previousElementSibling.querySelector('output').textContent=input.value+unit;}}
 item.querySelector('.image-design-sliders').innerHTML=fields.map(([k,n,min,max])=>`<label><span>${n}<output></output></span><input type="range" data-field="${k}" min="${min}" max="${max}"></label>`).join('');
 item.querySelectorAll('[data-field]').forEach(input=>input.oninput=()=>{draft[target][input.dataset.field]=Number(input.value);render();});item.querySelectorAll('[data-target]').forEach(b=>b.onclick=()=>{target=b.dataset.target;render();});
 toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden){section.querySelector('#dressup-panel').hidden=true;section.querySelector('.master-toggle').setAttribute('aria-expanded','false');}};section.querySelector('.master-toggle').addEventListener('click',()=>{panel.hidden=true;toggle.setAttribute('aria-expanded','false');});
 file.onchange=async()=>{const f=file.files[0],t=target,r=++revision;if(!f)return;try{if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>20*1024*1024)throw Error('対応画像を20MB以下で選択してください。');const img=new Image(),url=URL.createObjectURL(f);try{img.src=url;await img.decode();const ratio=Math.min(1,1200/Math.max(img.width,img.height));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);const src=canvas.toDataURL('image/webp',.78);if(r===revision){draft[t].src=src;delete draft[t].cropped;delete draft[t].crop;render();edit(t);}}finally{URL.revokeObjectURL(url);}}catch(e){KakeiboMessage.notify('画像を読み込めませんでした：'+e.message);}finally{file.value='';}};
 function edit(t){openImageCrop(draft[t],t,result=>{Object.assign(draft[t],result);render();});}
 item.querySelector('.image-crop-open').onclick=()=>edit(target);
 item.querySelector('.image-design-save').onclick=()=>{try{const next={...saved,[target]:{...draft[target]}};localStorage.setItem(key,JSON.stringify(next));saved=next;apply();KakeiboMessage.notify('画像設定を保存しました。');}catch(e){KakeiboMessage.notify('保存できませんでした。端末の空き容量を確認してください。');}};
 item.querySelector('.image-design-reset').onclick=async ()=>{if(!await KakeiboMessage.confirm('この画面の画像を初期設定に戻しますか？'))return;try{++revision;const next={...saved};delete next[target];localStorage.setItem(key,JSON.stringify(next));saved=next;draft[target]=defaults();apply();render();}catch(e){KakeiboMessage.notify('初期化できませんでした。');}};render();apply();}
 document.addEventListener('DOMContentLoaded',()=>{apply();const area=document.querySelector('.sub-page');if(area)new MutationObserver(apply).observe(area,{childList:true,subtree:true});});return {mount,sync:()=>{saved=JSON.parse(localStorage.getItem(key)||"{}")||{};apply();}};
})();

// Direct crop editor: normalized source coordinates, pointer and keyboard controls.
async function openImageCrop(data,target,done){
 const img=new Image(); img.src=data.src||'images/hero-flower.png';
 try{await img.decode();}catch(e){KakeiboMessage.notify('画像を読み込めませんでした。');return;}
 const dialog=document.createElement('dialog');dialog.className='transaction-dialog direct-crop-dialog';
 dialog.innerHTML=`<div class="form-heading"><h2>画像の編集</h2><button type="button" class="close-form" aria-label="キャンセル">×</button></div><p class="budget-help">枠の内側を移動・四隅と辺でサイズ変更。画像モードでは写真を移動できます。2本指またはホイールで拡大縮小。</p><div class="crop-tools"><button type="button" data-mode="frame" aria-pressed="true">枠を動かす</button><button type="button" data-mode="photo" aria-pressed="false">写真を動かす</button></div><canvas class="crop-canvas" tabindex="0" aria-label="切り取り範囲。矢印キーで移動、プラスとマイナスで拡大縮小"></canvas><div class="crop-tools"><button type="button" data-act="rotate">90°回転</button><button type="button" data-act="flip">左右反転</button><button type="button" data-act="reset">リセット</button></div><button type="button" class="save-transaction crop-confirm">この画像を使用する</button>`;
 document.body.append(dialog);dialog.showModal();const canvas=dialog.querySelector('canvas'),ctx=canvas.getContext('2d');
 let angle=data.crop?.angle||0,flip=!!data.crop?.flip,mode='frame',r=data.crop?.r?{...data.crop.r}:{x:.1,y:.2,w:.8,h:.6};
 const source=document.createElement('canvas'),sc=source.getContext('2d');let W,H,scale,ox,oy;const pointers=new Map();let gesture=null;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function bound(){r.w=clamp(r.w,.04,1);r.h=clamp(r.h,.04,1);r.x=clamp(r.x,0,1-r.w);r.y=clamp(r.y,0,1-r.h);}
 function orient(){const swap=angle%180!==0;source.width=swap?img.height:img.width;source.height=swap?img.width:img.height;sc.translate(source.width/2,source.height/2);sc.scale(flip?-1:1,1);sc.rotate(angle*Math.PI/180);sc.drawImage(img,-img.width/2,-img.height/2);}
 function draw(){bound();const width=Math.max(200,canvas.clientWidth);W=width;H=Math.min(360,width);const dpr=Math.min(2,devicePixelRatio||1);canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);scale=Math.min(W/source.width,H/source.height);ox=(W-source.width*scale)/2;oy=(H-source.height*scale)/2;ctx.fillStyle='#222';ctx.fillRect(0,0,W,H);ctx.drawImage(source,ox,oy,source.width*scale,source.height*scale);const a=rect();ctx.fillStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.rect(0,0,W,H);ctx.rect(a.x,a.y,a.w,a.h);ctx.fill('evenodd');ctx.strokeStyle='white';ctx.lineWidth=1.5;ctx.strokeRect(a.x,a.y,a.w,a.h);ctx.beginPath();for(let i=1;i<3;i++){ctx.moveTo(a.x+a.w*i/3,a.y);ctx.lineTo(a.x+a.w*i/3,a.y+a.h);ctx.moveTo(a.x,a.y+a.h*i/3);ctx.lineTo(a.x+a.w,a.y+a.h*i/3);}ctx.stroke();ctx.fillStyle='white';for(const x of [a.x,a.x+a.w/2,a.x+a.w])for(const y of [a.y,a.y+a.h/2,a.y+a.h])if(x!==a.x+a.w/2||y!==a.y+a.h/2)ctx.fillRect(x-4,y-4,8,8);}
 function rect(){return{x:ox+r.x*source.width*scale,y:oy+r.y*source.height*scale,w:r.w*source.width*scale,h:r.h*source.height*scale};}
 function point(e){const b=canvas.getBoundingClientRect();return{x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height};}
 function start(){const a=[...pointers.values()],p=a[0],b=rect();if(!p){gesture=null;return;}if(a.length>1){gesture={kind:'pinch',r:{...r},dist:Math.max(1,Math.hypot(a[1].x-p.x,a[1].y-p.y)),mid:{x:(p.x+a[1].x)/2,y:(p.y+a[1].y)/2}};return;}const near=18;let h=0,v=0;if(mode==='frame'){if(p.y>=b.y-near&&p.y<=b.y+b.h+near){if(Math.abs(p.x-b.x)<near)h=-1;else if(Math.abs(p.x-b.x-b.w)<near)h=1;}if(p.x>=b.x-near&&p.x<=b.x+b.w+near){if(Math.abs(p.y-b.y)<near)v=-1;else if(Math.abs(p.y-b.y-b.h)<near)v=1;}}gesture={kind:h||v?'resize':'move',h,v,p,r:{...r}};}
 canvas.onpointerdown=e=>{e.preventDefault();canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,point(e));start();};
 canvas.onpointermove=e=>{if(!pointers.has(e.pointerId)||!gesture)return;pointers.set(e.pointerId,point(e));const g=gesture,a=[...pointers.values()],p=a[0],sx=source.width*scale,sy=source.height*scale;r={...g.r};if(g.kind==='pinch'&&a.length>1){const f=g.dist/Math.max(1,Math.hypot(a[1].x-p.x,a[1].y-p.y));const mx=(p.x+a[1].x)/2,my=(p.y+a[1].y)/2;r.w=clamp(g.r.w*f,.04,1);r.h=clamp(g.r.h*f,.04,1);r.x=g.r.x+(g.r.w-r.w)/2-(mx-g.mid.x)/sx;r.y=g.r.y+(g.r.h-r.h)/2-(my-g.mid.y)/sy;}else if(g.kind==='move'){const sign=mode==='photo'?-1:1;r.x+=(p.x-g.p.x)/sx*sign;r.y+=(p.y-g.p.y)/sy*sign;}else if(g.kind==='resize'){const dx=(p.x-g.p.x)/sx,dy=(p.y-g.p.y)/sy;if(g.h<0){r.x=clamp(g.r.x+dx,0,g.r.x+g.r.w-.04);r.w=g.r.x+g.r.w-r.x;}if(g.h>0)r.w=clamp(g.r.w+dx,.04,1-g.r.x);if(g.v<0){r.y=clamp(g.r.y+dy,0,g.r.y+g.r.h-.04);r.h=g.r.y+g.r.h-r.y;}if(g.v>0)r.h=clamp(g.r.h+dy,.04,1-g.r.y);}draw();};
 function end(e){pointers.delete(e.pointerId);start();}canvas.onpointerup=end;canvas.onpointercancel=end;canvas.onlostpointercapture=end;
 function zoom(f){const w=clamp(r.w*f,.04,1),h=clamp(r.h*f,.04,1);r.x+=(r.w-w)/2;r.y+=(r.h-h)/2;r.w=w;r.h=h;draw();}
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(clamp(e.deltaY,-100,100)*.003));},{passive:false});canvas.onkeydown=e=>{if(['+','=','-','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(e.key==='+'||e.key==='=')zoom(.9);else if(e.key==='-')zoom(1.1);else{r.x+=e.key==='ArrowLeft'?-.01:e.key==='ArrowRight'?.01:0;r.y+=e.key==='ArrowUp'?-.01:e.key==='ArrowDown'?.01:0;draw();}}};
 dialog.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;dialog.querySelectorAll('[data-mode]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));});dialog.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{if(b.dataset.act==='rotate')angle=(angle+90)%360;else if(b.dataset.act==='flip')flip=!flip;else{angle=0;flip=false;}r={x:.1,y:.2,w:.8,h:.6};orient();draw();});
 dialog.querySelector('.close-form').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{window.removeEventListener('resize',draw);dialog.remove();});window.addEventListener('resize',draw);
 dialog.querySelector('.crop-confirm').onclick=()=>{try{const out=document.createElement('canvas');out.width=Math.max(1,Math.round(r.w*source.width));out.height=Math.max(1,Math.round(r.h*source.height));out.getContext('2d').drawImage(source,r.x*source.width,r.y*source.height,r.w*source.width,r.h*source.height,0,0,out.width,out.height);done({src:data.src||'images/hero-flower.png',cropped:out.toDataURL('image/webp',.8),crop:{r:{...r},angle,flip}});dialog.close();}catch(e){KakeiboMessage.notify('画像の編集に失敗しました。');}};orient();draw();
}
