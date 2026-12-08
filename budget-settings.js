
document.addEventListener("DOMContentLoaded", () => {

    const transactionKey = "my-kakeibo-transactions";
    const budgetKey = "my-kakeibo-budgets";

    const pageArea = document.querySelector(".sub-page");

    const navButtons =
        document.querySelectorAll(".bottom-nav button");

    let categories = Master.names("支出");

    let colors = categories.map(name => Master.color(name));

    const yen = value =>
        "¥" + value.toLocaleString("ja-JP");

    function read(key, fallback) {
        const value = localStorage.getItem(key);
        return value === null
            ? fallback
            : JSON.parse(value);
    }

    function monthKey(date) {
        return date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0");
    }

    let selectedDate = new Date();

    selectedDate.setDate(1);

    // ホームと同じ月を取得
    function syncMonth() {
        const [year, month] = window.KakeiboView.initialMonth();
        selectedDate = new Date(year, month - 1, 1);
    }

    function getBudgetData() {

        const budgets = read(budgetKey, {});

        return budgets[monthKey(selectedDate)] || {
            total: 100000,
            categories: {}
        };
    }

    function getExpenses() {

        return read(transactionKey, []).filter(item =>
            item.type === "支出" &&
            item.date.slice(0, 7) === monthKey(selectedDate)
        );
    }

    function progress(amount, budget, color) {

        const percent = budget > 0
            ? Math.min(amount / budget * 100, 100)
            : 0;

        return `
            <div class="budget-track">
                <div class="budget-fill"
                     style="width:${percent}%;
                     background:${amount > budget && budget > 0
                         ? Theme.color("#9C4F68") : color}">
                </div>
            </div>
        `;
    }

    // 予算管理画面
    function renderBudget() {
        categories = Master.names("支出"); colors = categories.map(name=>Master.color(name));

        const budget = getBudgetData();
        const expenses = getExpenses();

        const total = expenses.reduce(
            (sum, item) => sum + item.amount, 0
        );

        const remaining = budget.total - total;
        const now=new Date(), current=monthKey(now)===monthKey(selectedDate);
        const days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate()-now.getDate()+1;

        pageArea.innerHTML = `
            <header class="budget-header">

                <h2>予算管理</h2>
                <p>Plan your lovely life</p>

            </header>

            <div class="analysis-month real-month">

                <button id="budget-prev"
                        aria-label="前月">‹</button>

                <span>
                    ${selectedDate.getFullYear()}年
                    ${selectedDate.getMonth() + 1}月
                </span>

                <button id="budget-next"
                        aria-label="翌月">›</button>

            </div>

            <form id="budget-form">
                <button type="button" id="budget-copy-prev" class="save-transaction" style="margin-bottom:12px">前月の予算を引き継ぐ</button>
                <p class="budget-help" id="budget-copy-status" role="status"></p>

                <section class="budget-card">

                    <p class="budget-caption">
                        MONTHLY BUDGET
                    </p>

                    <label>月間予算（円）</label>

                    <input type="number"
                           id="monthly-budget"
                           min="1"
                           max="999999999"
                           step="1"
                           inputmode="numeric"
                           value="${budget.total}"
                           required>

                    <p class="budget-caption">
                        現在の支出
                    </p>

                    <div class="budget-main-amount">
                        ${yen(total)}
                    </div>

                    ${progress(total, budget.total, Theme.color("#CD98AC"))}
                    ${current?`<div class="kb-budget-daily"><span>残り ${days}日（今日を含む）</span><strong>1日あたり ${yen(Math.floor(Math.max(0,remaining)/days))}</strong></div>`:''}

                    <p class="budget-remaining
                        ${remaining < 0 ? "over-budget" : ""}">

                        ${remaining < 0
                            ? "予算超過" : "残り予算"}

                        ${yen(Math.abs(remaining))}

                    </p>

                </section>

                <h3 class="budget-section-title">
                    カテゴリー別予算
                </h3>

                <p class="budget-help">
                    0円は予算未設定として扱います。
                </p>

                ${categories.map((name, index) => {

                    const limit =
                        budget.categories[name] || 0;

                    const spent = expenses
                        .filter(item => item.category === name)
                        .reduce(
                            (sum, item) => sum + item.amount, 0
                        );

                    return `
                        <section class="category-budget-card">

                            <div class="category-budget-heading">

                                <span class="category-dot"
                                    style="background:${colors[index]}">
                                </span>

                                <span>${Master.escape(name)}</span>

                                <strong>${yen(spent)}</strong>

                            </div>

                            ${progress(spent, limit, colors[index])}

                            <div class="category-budget-input">

                                <label for="limit-${index}">
                                    予算（円）
                                </label>

                                <input type="number"
                                       id="limit-${index}"
                                       data-category-index="${index}"
                                       min="0"
                                       max="999999999"
                                       step="1"
                                       inputmode="numeric"
                                       value="${limit}"
                                       required>

                            </div>

                            <p class="budget-remaining
                                ${limit > 0 && spent > limit
                                    ? "over-budget" : ""}">

                                ${limit === 0
                                    ? "予算未設定"
                                    : spent > limit
                                        ? "予算超過 " + yen(spent - limit)
                                        : "残り " + yen(limit - spent)}

                            </p>

                        </section>
                    `;

                }).join("")}

                <p id="category-budget-total"
                   class="budget-help">
                </p>

                <button type="submit"
                        class="save-transaction">

                    予算を保存する

                </button>

            </form>
        `;

        function moveMonth(direction) {

            const next = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + direction, 1);
            window.KakeiboView.setMonth(next.getFullYear(), next.getMonth() + 1);
            syncMonth();

            renderBudget();
        }

        pageArea.querySelector("#budget-prev")
            .addEventListener("click", () => moveMonth(-1));

        pageArea.querySelector("#budget-next")
            .addEventListener("click", () => moveMonth(1));

        const form = pageArea.querySelector("#budget-form");

        const inputs = [
            ...form.querySelectorAll("[data-category-index]")
        ];

        function updateCategoryTotal() {

            const sum = inputs.reduce(
                (total, input) => total + (parseMoney(input.value) || 0),
                0
            );

            const monthly = parseMoney(
    form.querySelector("#monthly-budget").value
);

            form.querySelector("#category-budget-total")
                .textContent =
                    "カテゴリー予算合計：" + yen(sum) +
                    (sum > monthly
                        ? "（月間予算を超えています）"
                        : "");
        }

        form.querySelector('#budget-copy-prev').addEventListener('click', async () => {
            const budgets = read(budgetKey, {});
            const prev = monthKey(new Date(selectedDate.getFullYear(), selectedDate.getMonth()-1, 1));
            const source = budgets[prev];
            if (!source) { KakeiboMessage.notify('前月の保存済み予算がありません。'); return; }
            if (!Number.isSafeInteger(source.total) || source.total < 1 || source.total > 999999999 || !source.categories || categories.some(n => {const v=source.categories[n] ?? 0; return !Number.isSafeInteger(v)||v<0||v>999999999;})) {KakeiboMessage.notify('前月の予算データを確認してください。');return;}
            if (!await KakeiboMessage.confirm(`${prev} の月間予算・カテゴリー別予算を入力欄にコピーしますか？ 現在の入力内容は置き換わります。保存するまでは登録済み予算は変わりません。`)) return;
            const fill = (input, value) => {input.value = input.type === 'number' ? String(value) : value.toLocaleString('ja-JP'); input.dispatchEvent(new Event('input',{bubbles:true}));};
            fill(form.querySelector('#monthly-budget'), source.total);
            inputs.forEach((input,i)=>fill(input,source.categories[categories[i]] ?? 0));
            form.querySelector('#budget-copy-status').textContent='前月の予算をコピーしました。内容を確認して保存してください。';
        });
        form.addEventListener("input", updateCategoryTotal);

        updateCategoryTotal();

        form.addEventListener("submit", event => {

            event.preventDefault();

            try {

                const total = parseMoney(
    form.querySelector("#monthly-budget").value
);

                const categoryBudgets = Object.create(null);

                inputs.forEach(input => {

                    const index =
                        Number(input.dataset.categoryIndex);

                    categoryBudgets[categories[index]] =
    parseMoney(input.value);

                });

                const budgets = read(budgetKey, {});

                budgets[monthKey(selectedDate)] = {
                    total,
                    categories: categoryBudgets
                };

                localStorage.setItem(
                    budgetKey,
                    JSON.stringify(budgets)
                );

                KakeiboMessage.notify("予算を保存しました。");

                window.KakeiboView.refresh();

            } catch (error) {

                KakeiboMessage.notify("予算を保存できませんでした。");

            }

        });
    }

    // バックアップファイルを作成
    const recurringKey = "my-kakeibo-recurring";
    const localDay = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const dateOK = v => typeof v==='string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(new Date(v+'T00:00:00')) && localDay(new Date(v+'T00:00:00'))===v;
    function validRecurring(r) {
        return r && typeof r.id==='string' && /^[a-zA-Z0-9-]+$/.test(r.id) && typeof r.name==='string' && r.name.trim() && ['収入','支出'].includes(r.type) && Number.isSafeInteger(r.amount) && r.amount>0 && typeof r.category==='string' && typeof r.payment==='string' && ['weekly','monthly','yearly'].includes(r.frequency) && dateOK(r.start) && (!r.end || dateOK(r.end)&&r.end>=r.start) && typeof r.enabled==='boolean' && dateOK(r.cursor) && Number.isInteger(r.day) && r.day>=1 && r.day<=31 && Number.isInteger(r.month) && r.month>=1 && r.month<=12 && Number.isInteger(r.weekday) && r.weekday>=0 && r.weekday<=6;
    }
    const normalizedName = v => String(v ?? '').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
    function sameOccurrence(a,b) {
        return !!normalizedName(a.name) && normalizedName(a.name)===normalizedName(b.name) && a.date===b.date && a.type===b.type && a.amount===b.amount && a.payment===b.payment;
    }
    window.KakeiboRecurringMatch = sameOccurrence;
    function runRecurring() {
        const rules=read(recurringKey,[]), tx=read(transactionKey,[]), today=localDay(new Date());
        const ids=new Set(tx.flatMap(t=>[t.id,t.recurringOccurrenceId].filter(Boolean)));
        let changed=false, advanced=false;
        const matched=new Set();
        for(const r of rules) {
            if(!validRecurring(r)||!r.enabled||!Master.names(r.type).includes(r.category)||!Master.payments().includes(r.payment)) continue;
            let d=new Date((r.cursor>r.start?r.cursor:r.start)+'T00:00:00');
            const end=r.end&&r.end<today?r.end:today;
            let limit=0;
            while(localDay(d)<=end && limit++<37000) {
                const day=localDay(d), last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
                const due=r.frequency==='weekly'?d.getDay()===r.weekday:d.getDate()===Math.min(r.day,last)&&(r.frequency==='monthly'||d.getMonth()+1===r.month);
                const id='recurring-'+r.id+'-'+day;
                if(due&&!ids.has(id)) {
                    const occurrence={id,date:day,name:r.name,type:r.type,amount:r.amount,category:r.category,payment:r.payment,source:'定期取引'};
                    const existing=tx.find(t=>t.source!=='定期取引'&&!t.recurringOccurrenceId&&!matched.has(t.id)&&sameOccurrence(t,occurrence));
                    if(existing){matched.add(existing.id);existing.recurringOccurrenceId=id;changed=true;}
                    else {tx.push(occurrence);ids.add(id);changed=true;}
                }
                d.setDate(d.getDate()+1);r.cursor=localDay(d);advanced=true;
            }
        }
        if(changed)localStorage.setItem(transactionKey,JSON.stringify(tx));
        if(advanced)localStorage.setItem(recurringKey,JSON.stringify(rules));
        return changed;
    }
    function mountRecurring() {
        const section=document.createElement('section');
        section.innerHTML=`<h3 class="budget-section-title">取引管理</h3><div class="settings-card"><button type="button" class="settings-item master-toggle" aria-expanded="false" aria-controls="recurring-panel"><span>定期取引管理<small>固定費・定期収入の自動登録</small></span><b>›</b></button><div id="recurring-panel" hidden></div></div>`;
        pageArea.querySelector('.dressup-section').after(section);
        const panel=section.querySelector('#recurring-panel'), toggle=section.querySelector('button');
        toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));toggle.querySelector('b').textContent=panel.hidden?'›':'⌄';};
        const esc=Master.escape;
        function draw(edit=null) {
            const rules=read(recurringKey,[]);
            panel.innerHTML=rules.map((r,i)=>`<div class="category-budget-card" style="margin-top:10px"><p>${esc(r.name)}　${r.type==='収入'?'+':'−'}¥${r.amount.toLocaleString('ja-JP')}</p><small>${r.frequency==='weekly'?'毎週 '+['日','月','火','水','木','金','土'][r.weekday]+'曜日':r.frequency==='monthly'?'毎月 '+r.day+'日':'毎年 '+r.month+'月'+r.day+'日'}</small><div style="display:flex;gap:12px;margin-top:10px"><button type="button" data-toggle="${i}">${r.enabled?'自動登録 ON':'自動登録 OFF'}</button><button type="button" data-edit="${i}">編集</button><button type="button" data-remove="${i}">削除</button></div></div>`).join('')+`<button type="button" class="save-transaction" data-add>＋ 定期取引を追加</button><div data-form></div>`;
            function saveRules(){try{localStorage.setItem(recurringKey,JSON.stringify(rules));runRecurring();window.KakeiboView.refresh();draw();}catch(e){KakeiboMessage.notify('保存できませんでした：'+e.message);}}
            panel.querySelectorAll('[data-toggle]').forEach(b=>b.onclick=()=>{const r=rules[+b.dataset.toggle];r.enabled=!r.enabled;if(r.enabled&&r.cursor<localDay(new Date()))r.cursor=localDay(new Date());saveRules();});
            panel.querySelectorAll('[data-remove]').forEach(b=>b.onclick=async ()=>{if(await KakeiboMessage.confirm('定期設定を削除しますか？ 登録済み取引は残ります。')){rules.splice(+b.dataset.remove,1);saveRules();}});
            panel.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>draw(+b.dataset.edit));
            panel.querySelector('[data-add]').onclick=()=>form(null);
            function form(index){
                const r=rules[index]||{type:'支出',name:'',amount:'',frequency:'monthly',day:1,month:1,weekday:1,start:localDay(new Date()),end:'',enabled:true};
                const area=panel.querySelector('[data-form]');
                area.innerHTML=`<form id="transaction-form"><label>収支区分</label><select name="type"><option>支出</option><option>収入</option></select><label>取引名</label><input name="name" required maxlength="100" value="${esc(r.name)}"><label>金額（円）</label><input name="amount" type="number" min="1" step="1" required value="${r.amount}"><label>カテゴリー</label><select name="category"></select><label>支払方法</label><select name="payment">${Master.payments().map(n=>`<option>${esc(n)}</option>`).join('')}</select><label>頻度</label><select name="frequency"><option value="weekly">毎週</option><option value="monthly">毎月</option><option value="yearly">毎年</option></select><label data-week>曜日<select name="weekday">${['日','月','火','水','木','金','土'].map((n,i)=>`<option value="${i}">${n}曜日</option>`).join('')}</select></label><label data-month>月<input name="month" type="number" min="1" max="12" value="${r.month}"></label><label data-day>日<input name="day" type="number" min="1" max="31" value="${r.day}"></label><label>開始日</label><input name="start" type="date" required value="${r.start}"><label>終了日（任意）</label><input name="end" type="date" value="${r.end||''}"><button class="save-transaction">保存する</button><button type="button" class="kb-secondary" data-cancel>キャンセル</button></form>`;
                area.querySelector("[data-cancel]").onclick=()=>area.replaceChildren();
                const f=area.querySelector('form'), e=f.elements; e.type.value=r.type;e.frequency.value=r.frequency;e.weekday.value=r.weekday;if(r.payment)e.payment.value=r.payment;
                function categories(){e.category.innerHTML=Master.names(e.type.value).map(n=>`<option>${esc(n)}</option>`).join('');if(Master.names(e.type.value).includes(r.category))e.category.value=r.category;}
                function frequency(){area.querySelector('[data-week]').hidden=e.frequency.value!=='weekly';area.querySelector('[data-month]').hidden=e.frequency.value!=='yearly';area.querySelector('[data-day]').hidden=e.frequency.value==='weekly';}
                e.type.onchange=categories;e.frequency.onchange=frequency;categories();frequency();
                f.onsubmit=ev=>{ev.preventDefault();const start=e.start.value, today=localDay(new Date());const item={id:r.id||crypto.randomUUID(),type:e.type.value,name:e.name.value.trim(),amount:parseMoney(e.amount.value),category:e.category.value,payment:e.payment.value,frequency:e.frequency.value,day:Number(e.day.value),month:Number(e.month.value),weekday:Number(e.weekday.value),start,end:e.end.value,enabled:r.enabled,cursor:r.id?(r.cursor>today?r.cursor:today):start};if(!validRecurring(item)){KakeiboMessage.notify('入力内容を確認してください。');return;}if(index===null)rules.push(item);else rules[index]=item;saveRules();};
            }
            if(edit!==null)form(edit);
        }
        draw();
    }
    function checkRecurring(){try{if(runRecurring())window.KakeiboView.refresh();}catch(e){console.warn('定期取引の登録に失敗',e);}}
    setTimeout(checkRecurring,0);
    window.addEventListener('focus',checkRecurring);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkRecurring();});

    const goalsKey='my-kakeibo-goals';
    const goalBalance=g=>g.initial+g.entries.reduce((s,e)=>s+e.amount,0);
    const validGoal=g=>g&&typeof g.id==='string'&&g.id.length>0&&typeof g.name==='string'&&g.name.trim()&&g.name.length<=100&&Number.isSafeInteger(g.target)&&g.target>0&&Number.isSafeInteger(g.initial)&&g.initial>=0&&typeof g.deadline==='string'&&(!g.deadline||dateOK(g.deadline))&&Array.isArray(g.entries)&&g.entries.every(e=>e&&dateOK(e.date)&&Number.isSafeInteger(e.amount)&&e.amount!==0)&&Number.isSafeInteger(goalBalance(g))&&goalBalance(g)>=0;
    function goalMonthly(g,balance){if(!g.deadline||balance>=g.target)return '';const today=localDay(new Date());if(g.deadline<today)return '達成期限を過ぎています';const a=new Date(today+'T00:00:00'),b=new Date(g.deadline+'T00:00:00');const n=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth()+1;return '今月から毎月 '+yen(Math.ceil((g.target-balance)/n))+' の積立が目安';}
    function mountGoals(){
        const section=document.createElement('section');
        section.innerHTML='<div class="settings-card"><button type="button" class="settings-item master-toggle" aria-expanded="false" aria-controls="goals-panel"><span>貯金目標<small>目的別の積立・達成管理</small></span><b>›</b></button><div id="goals-panel" hidden></div></div>';
        pageArea.querySelector('#recurring-panel').closest('section').after(section);
        const panel=section.querySelector('#goals-panel'), toggle=section.querySelector('button'), esc=Master.escape;
        const yen=n=>'¥'+n.toLocaleString('ja-JP');
        toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));toggle.querySelector('b').textContent=panel.hidden?'›':'⌄';if(!panel.hidden)draw();};
        function draw(){
            const goals=read(goalsKey,[]);
            panel.innerHTML=`<div class="goal-summary">現在の貯金合計<strong>${yen(goals.reduce((s,g)=>s+goalBalance(g),0))}</strong>目標合計 ${yen(goals.reduce((s,g)=>s+g.target,0))}</div>`+goals.map((g,i)=>{const balance=goalBalance(g),pct=balance/g.target*100;return `<article class="goal-card"><div class="goal-heading"><strong>${esc(g.name)}</strong><span>${pct.toFixed(1)}%</span></div><small>${g.deadline?esc(g.deadline):'期限なし'}</small><div class="goal-heading"><strong>${yen(balance)}</strong><small>目標 ${yen(g.target)}</small></div><div class="goal-track"><div style="width:${Math.min(100,pct)}%"></div></div><small>${goalMonthly(g,balance)}</small><small>${balance>=g.target?'目標達成！':'達成まであと '+yen(g.target-balance)}</small><div class="goal-actions"><button type="button" data-deposit="${i}">＋ 積立</button><button type="button" data-withdraw="${i}">取り崩し</button><button type="button" data-edit="${i}">編集</button><button type="button" data-delete="${i}">削除</button></div><details><summary>積立履歴 (${g.entries.length}件)</summary>${g.entries.slice().reverse().map(e=>`<div class="goal-heading"><span>${esc(e.date)}</span><span>${e.amount>0?'+':'−'}${yen(Math.abs(e.amount))}</span></div>`).join('')||'<small>履歴はありません</small>'}</details></article>`;}).join('')+'<button type="button" class="save-transaction" data-add>＋ 新しい目標を作成する</button><div data-goal-form></div>';
            const area=panel.querySelector('[data-goal-form]');
            function save(){try{if(!goals.every(validGoal))throw Error('金額または日付を確認してください。');localStorage.setItem(goalsKey,JSON.stringify(goals));window.KakeiboView.refresh();draw();}catch(e){KakeiboMessage.notify('保存できませんでした：'+e.message);}}
            function form(i){const g=goals[i]||{name:'',target:'',initial:0,deadline:'',entries:[]};area.innerHTML=`<form class="goal-form"><label>目標名<input name="name" required maxlength="100" value="${esc(g.name)}"></label><label>目標金額<input name="target" type="number" min="1" step="1" required value="${g.target}"></label><label>初期貯金額<input name="initial" type="number" min="0" step="1" required value="${g.initial}"></label><label>達成期限（任意）<input name="deadline" type="date" value="${g.deadline}"></label><button class="save-transaction">保存する</button><button type="button" data-cancel>キャンセル</button></form>`;const f=area.querySelector('form');f.onsubmit=e=>{e.preventDefault();const v=f.elements,item={...g,id:g.id||crypto.randomUUID(),name:v.name.value.trim(),target:parseMoney(v.target.value),initial:parseMoney(v.initial.value),deadline:v.deadline.value};if(!validGoal(item)){KakeiboMessage.notify('入力内容を確認してください。');return;}if(i===null)goals.push(item);else goals[i]=item;save();};area.querySelector('[data-cancel]').onclick=()=>area.replaceChildren();area.scrollIntoView({block:'nearest'});}
            function entry(i,sign){area.innerHTML=`<form class="goal-form"><label>${sign>0?'積立':'取り崩し'}金額<input name="amount" type="number" min="1" step="1" required></label><label>日付<input name="date" type="date" required value="${localDay(new Date())}"></label><button class="save-transaction">記録する</button><button type="button" data-cancel>キャンセル</button></form>`;const f=area.querySelector('form');f.onsubmit=e=>{e.preventDefault();const amount=parseMoney(f.elements.amount.value)*sign,date=f.elements.date.value;if(!Number.isSafeInteger(amount)||!amount||!dateOK(date)||goalBalance(goals[i])+amount<0){KakeiboMessage.notify('金額または日付を確認してください。');return;}goals[i].entries.push({amount,date});save();};area.querySelector('[data-cancel]').onclick=()=>area.replaceChildren();area.scrollIntoView({block:'nearest'});}
            panel.querySelector('[data-add]').onclick=()=>form(null);
            for(const b of panel.querySelectorAll('[data-edit]'))b.onclick=()=>form(+b.dataset.edit);
            for(const b of panel.querySelectorAll('[data-deposit]'))b.onclick=()=>entry(+b.dataset.deposit,1);
            for(const b of panel.querySelectorAll('[data-withdraw]'))b.onclick=()=>entry(+b.dataset.withdraw,-1);
            for(const b of panel.querySelectorAll('[data-delete]'))b.onclick=async ()=>{if(await KakeiboMessage.confirm('目標と積立履歴を削除しますか？')){goals.splice(+b.dataset.delete,1);save();}};
        }
    }

    const preferenceKeys = ["my-kakeibo-detail-mode", "my-kakeibo-chart-display-analysis", "my-kakeibo-chart-display-annual"];
    function validatePreferences(p) {
        if (!p || typeof p !== "object" || Array.isArray(p) || Object.keys(p).some(k=>!preferenceKeys.includes(k)) || preferenceKeys.some(k=>!Object.hasOwn(p,k))) throw Error("表示設定が不正です。");
        for (const k of preferenceKeys) {
            const v=p[k]; if(v===null) continue;
            if(typeof v!=="string") throw Error("表示設定が不正です。");
            if(k.endsWith("detail-mode")) { if(!["list","calendar"].includes(v)) throw Error("明細表示設定が不正です。"); }
            else { const c=JSON.parse(v); if(!c || !["both","income","expense"].includes(c.mode) || !["auto","fixed"].includes(c.kind)) throw Error("グラフ設定が不正です。"); }
        }
    }
    function storageSummary() {
        try {
            let bytes=0;
            for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k && k.startsWith("my-kakeibo-")) bytes+=2*(k.length+(localStorage.getItem(k)||"").length);}
            return (bytes/1024/1024).toFixed(2)+" MB（概算）";
        } catch (_) { return "取得できません"; }
    }
    function exportBackup() {

        try {

            const backup = {
                app: "My Kakeibo",
                version: 3,
                preferences: Object.fromEntries(preferenceKeys.map(k => [k, localStorage.getItem(k)])),
                recurring: read(recurringKey, []),
                goals: read(goalsKey, []),
                homeWidgets: HomeWidgets.get(),
                fonts: KakeiboFonts.get(),
                identity: KakeiboIdentity.get(),
                icon: KakeiboIcon.get(),
                exportedAt: new Date().toISOString(),
                transactions: read(transactionKey, []),
                budgets: read(budgetKey, {}),
                master: Master.export(),
                seasonAuto: Theme.auto(),
                theme: localStorage.getItem("my-kakeibo-dressup") || "mellow",
                images: read("my-kakeibo-image-design-v1", {}),
                trash: read("my-kakeibo-trash", []),
                deletedPayPay: read("my-kakeibo-deleted-paypay", []),
                selectedMonth: window.KakeiboView.initialMonth()
            };

            const blob = new Blob(
                [JSON.stringify(backup, null, 2)],
                { type: "application/json" }
            );

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download =
                "my-kakeibo-backup-" +
                new Date().toISOString().slice(0, 10) +
                ".json";

            document.body.appendChild(link);
            link.click();
            try{localStorage.setItem("my-kakeibo-last-backup",new Date().toISOString());}catch(_){}
            const status=pageArea.querySelector("#kb-backup-status");if(status)status.textContent=backupStatus();
            link.remove();

            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 1000);

        } catch (error) {

            KakeiboMessage.notify("バックアップを作成できませんでした。");

        }
    }

    // 復元データの検証
    function validateBackup(data) {

        if (
            !data ||
            data.app !== "My Kakeibo" ||
            ![1, 2, 3].includes(data.version) ||
            !Array.isArray(data.transactions) ||
            !data.budgets ||
            typeof data.budgets !== "object" ||
            Array.isArray(data.budgets)
        ) {
            throw new Error("対応していないファイルです。");
        }

        const validAmount = (value, min = 0) =>
            Number.isSafeInteger(value) &&
            value >= min &&
            value <= 999999999;

        const validDate = value => {

            if (
                typeof value !== "string" ||
                !/^\d{4}-\d{2}-\d{2}$/.test(value)
            ) return false;

            const date = new Date(value + "T00:00:00Z");

            return !Number.isNaN(date.getTime()) &&
                date.toISOString().slice(0, 10) === value;
        };

        const ids = new Set();

        const trash = data.version >= 2 ? data.trash : [];
        if (!Array.isArray(trash) || trash.some(e => !e || !e.item || !Number.isSafeInteger(e.deletedAt) || e.deletedAt < 0)) throw Error("ゴミ箱データが不正です。");
        for (const item of [...data.transactions, ...trash.map(e => e.item)]) {

            if (
                !item ||
                typeof item.id !== "string" ||
                !item.id ||
                ids.has(item.id) ||
                !validDate(item.date) ||
                typeof item.name !== "string" ||
                !item.name.trim() ||
                !["収入", "支出"].includes(item.type) ||
                !validAmount(item.amount, 1) ||
                typeof item.category !== "string" ||
                typeof item.payment !== "string"
            ) {
                throw new Error("取引データが不正です。");
            }

            ids.add(item.id);
        }

        for (const [month, budget] of Object.entries(data.budgets)) {

            if (
                !/^\d{4}-(0[1-9]|1[0-2])$/.test(month) ||
                !budget ||
                !validAmount(budget.total, 1) ||
                !budget.categories ||
                typeof budget.categories !== "object" ||
                Array.isArray(budget.categories)
            ) {
                throw new Error("予算データが不正です。");
            }

            for (const [name, value] of Object.entries(
                budget.categories
            )) {

                if (
                    !Master.validName(name) ||
                    !validAmount(value)
                ) {
                    throw new Error("カテゴリー予算が不正です。");
                }
            }
        }
    }

    function validateExtras(data) {
        const themes = ["mellow","feminine","cute","elegant","chic-modern","botanical","french-classic","pure-blue","romantic-rose","spring","summer","autumn","winter"];
        const object = v => v && typeof v === "object" && !Array.isArray(v);
        const range = (v,min,max) => Number.isFinite(v) && v >= min && v <= max;
        const image = v => typeof v === "string" && (v === "" || v === "images/hero-flower.png" || /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(v));
        if (data.seasonAuto !== undefined && typeof data.seasonAuto !== "boolean") throw Error("季節設定が不正です。");
        if (!themes.includes(data.theme) || !object(data.images) || !Array.isArray(data.deletedPayPay) || !data.deletedPayPay.every(v=>typeof v === "string" && v.startsWith("paypay-") && v.length>7) || new Set(data.deletedPayPay).size !== data.deletedPayPay.length) throw Error("追加設定が不正です。");
        const m = data.selectedMonth;
        if (!Array.isArray(m) || m.length!==2 || !m.every(Number.isInteger) || !range(m[0],1000,9999) || !range(m[1],1,12)) throw Error("選択年月が不正です。");
        for (const [key,d] of Object.entries(data.images)) {
            if (!["home","settings"].includes(key) || !object(d) || !image(d.src) || (d.cropped !== undefined && !image(d.cropped)) || !range(d.zoom,100,300) || !range(d.x,0,100) || !range(d.y,0,100) || !range(d.opacity,0,100) || !range(d.fade,0,100) || !range(d.blur,0,20)) throw Error("画像設定が不正です。");
            if (d.crop !== undefined) {
                const c=d.crop, r=c?.r;
                if (!object(c) || !object(r) || ![0,90,180,270].includes(c.angle) || typeof c.flip!=="boolean" || !range(r.x,0,1) || !range(r.y,0,1) || !range(r.w,.039999,1) || !range(r.h,.039999,1) || r.x+r.w>1.000001 || r.y+r.h>1.000001) throw Error("画像の切り取り設定が不正です。");
            }
        }
        const identity = item => item.source === "PayPay CSV" && item.transactionNumber ? "paypay-" + item.transactionNumber : item.id;
        const active = new Set(data.transactions.map(identity));
        if (data.deletedPayPay.some(id=>active.has(id)) || data.trash.some(e=>active.has(identity(e.item)) || (e.item.source === "PayPay CSV" && !data.deletedPayPay.includes(identity(e.item))))) throw Error("削除履歴と取引データが矛盾しています。");
    }

    // バックアップから復元（旧版にも対応）
    async function importBackup(file) {
        if (!file) return;
        try {
            if (file.size > 20 * 1024 * 1024) throw Error("ファイルが大きすぎます。");
            const data = JSON.parse(await file.text());
            validateBackup(data);
            if (data.version >= 2) validateExtras(data);
            if (data.version === 3) validatePreferences(data.preferences);
            if (data.recurring !== undefined && (!Array.isArray(data.recurring)||!data.recurring.every(validRecurring)||new Set(data.recurring.map(r=>r.id)).size!==data.recurring.length)) throw Error("定期取引設定が不正です。");
            if(data.goals!==undefined && (!Array.isArray(data.goals)||!data.goals.every(validGoal)||new Set(data.goals.map(g=>g.id)).size!==data.goals.length)) throw Error("貯金目標が不正です。");
            if(data.homeWidgets!==undefined&&!HomeWidgets.valid(data.homeWidgets)) throw Error("ホーム画面設定が不正です。");
            if(data.fonts!==undefined&&!KakeiboFonts.valid(data.fonts)) throw Error("フォント設定が不正です。");
            if(data.identity!==undefined&&!KakeiboIdentity.valid(data.identity)) throw Error("アプリ名設定が不正です。");
            if(data.icon!==undefined&&!KakeiboIcon.valid(data.icon)) throw Error("アイコン設定が不正です。");
            const restoredMaster = Master.prepareBackup(data);
            const full = data.version >= 2;
            if (!await KakeiboMessage.confirm("現在の家計簿データを上書きします。事前にバックアップを保存してください。\n取引 " + data.transactions.length + "件" + (full ? "・ゴミ箱 " + data.trash.length + "件・画像・テーマを復元します。" : "を復元します。旧形式のため画像・テーマ・選択月は維持し、ゴミ箱と削除履歴は空になります。") + "\n続行しますか？")) return;
            const changes = {
                [recurringKey]: JSON.stringify(data.recurring || []),
                [goalsKey]: JSON.stringify(data.goals || []),
                [transactionKey]: JSON.stringify(data.transactions),
                [budgetKey]: JSON.stringify(data.budgets),
                [Master.key]: JSON.stringify(restoredMaster),
                "my-kakeibo-theme-v2": "1",
                "my-kakeibo-trash": JSON.stringify(full ? data.trash : []),
                "my-kakeibo-deleted-paypay": JSON.stringify(full ? data.deletedPayPay : [])
            };
            if(data.homeWidgets!==undefined) changes[HomeWidgets.key]=JSON.stringify(data.homeWidgets);
            if(data.fonts!==undefined) changes[KakeiboFonts.key]=JSON.stringify(data.fonts);
            if(data.identity!==undefined) changes[KakeiboIdentity.key]=JSON.stringify(data.identity);
            if(data.icon!==undefined) changes[KakeiboIcon.key]=JSON.stringify(data.icon);
            if (full) Object.assign(changes, {
                "my-kakeibo-dressup": data.theme,
                "my-kakeibo-season-auto": data.seasonAuto ? "1" : "0",
                "my-kakeibo-image-design-v1": JSON.stringify(data.images),
                "my-kakeibo-selected-month": JSON.stringify(data.selectedMonth)
            });
            if(data.version===3) Object.assign(changes,data.preferences);
            const old = Object.keys(changes).map(k=>[k,localStorage.getItem(k)]);
            try {
                // 先に対象キーを解放し、一時的な容量超過を避ける
                for (const k of Object.keys(changes)) localStorage.removeItem(k);
                for (const [k,v] of Object.entries(changes)) if(v!==null) localStorage.setItem(k,v);
            } catch (error) {
                try {
                    for (const k of Object.keys(changes)) localStorage.removeItem(k);
                    for (const [k,v] of old) if (v!==null) localStorage.setItem(k,v);
                } catch (_) { throw Error("元のデータの復旧にも失敗しました。保存済みバックアップを使用してください。"); }
                throw Error("保存容量が不足しているか、保存できません。元のデータに戻しました。");
            }
            if (full) window.KakeiboView.setMonth(...data.selectedMonth);
            KakeiboMessage.notify("データを復元しました。");
            window.KakeiboView.refresh("restore");
        } catch (error) {
            KakeiboMessage.notify("復元できませんでした：" + error.message);
        }
    }

    // 設定画面
    // 設定の既存DOMを移動し、イベントと入力フォームを維持する。
    function organizeSettings() {
        const q = s => pageArea.querySelector(s);
        const icons = {
            design:'<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4c-1-1 0-2 2-2h2a3 3 0 0 0 0-6 9 9 0 0 0-6-6Z"/><circle cx="7" cy="10" r="1"/><circle cx="12" cy="7" r="1"/>',
            info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
            font:'<path d="M4 5h16M12 5v14M8 19h8"/>',
            icon:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 7v10M7 12h10"/><circle cx="12" cy="12" r="3"/>',
            home:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18M10 10v11"/>',
            recurring:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M12 13v3l2 1"/>',
            goals:'<path d="M5 10c0-4 4-6 8-5l3-2v4l3 2h2v5h-3l-2 3v3h-3v-2H9v2H6v-4c-2-1-3-3-3-5H1"/><path d="M9 8h4M16 10h.01"/>'
        };
        const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[k]}</svg>`;
        const button=id=>q(`[aria-controls="${id}"]`);
        for(const [id,k] of Object.entries({'identity-design-panel':'info','font-design-panel':'font','icon-design-panel':'icon','home-widget-panel':'home','recurring-panel':'recurring','goals-panel':'goals'})) {
            const b=button(id); if(b&&!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',svg(k));
        }
        const card=q('.dressup-section .settings-card');
        const dress=button('dressup-panel'), dressPanel=q('#dressup-panel');
        const identity=button('identity-design-panel');
        identity.querySelector('span').firstChild.textContent='アプリについて';
        const about=q('.settings-about');
        if(about){const heading=about.previousElementSibling; if(heading?.classList.contains('budget-section-title'))heading.remove();about.classList.remove('settings-card');about.classList.add('settings-about-inline');q('#identity-design-panel').append(about);}
        const group=document.createElement('div');group.className='settings-design-group';
        group.innerHTML=`<button type="button" class="settings-item master-toggle" aria-expanded="false" aria-controls="design-group-panel">${svg('design')}<span>デザイン設定<small>配色・アプリ情報・書体・アイコン・画像</small></span><b class="master-arrow">›</b></button><div id="design-group-panel" class="settings-design-inner" hidden></div>`;
        const inner=group.querySelector('#design-group-panel'),toggle=group.querySelector('button');
        toggle.onclick=()=>{inner.hidden=!inner.hidden;toggle.setAttribute('aria-expanded',String(!inner.hidden));};
        const first=document.createElement('div');first.className='settings-design-row';first.append(dress,dressPanel);inner.append(first);
        for(const id of ['identity-design-panel','font-design-panel','icon-design-panel','image-design-panel']){const row=button(id).parentElement;row.classList.add('settings-design-row');inner.append(row);}
        card.prepend(group);
        const recurring=q('#recurring-panel'), goals=q('#goals-panel'), goalSection=goals.closest('section');
        const transactionCard=recurring.parentElement;transactionCard.classList.add('settings-transaction-group');
        transactionCard.append(button('goals-panel'),goals);goalSection.remove();
    }

    function backupStatus(){const v=localStorage.getItem('my-kakeibo-last-backup');return v&&!isNaN(new Date(v))?'最終バックアップ出力：'+new Date(v).toLocaleString('ja-JP'):'バックアップ出力履歴なし';}
    function exportCSV(){try{const rows=read(transactionKey,[]);const quote=v=>'"'+String(v??'').replace(/^[=+\-@\t\r]/,"'$&").replace(/"/g,'""')+'"';const csv=[['日付','取引名','収支区分','金額','カテゴリー','支払方法','支出の種類'],...rows.map(t=>[t.date,t.name,t.type,t.amount,t.category,t.payment,t.type==='支出'?({fixed:'固定費',variable:'変動費'}[t.costType]||'未分類'):''])].map(r=>r.map(quote).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='my-kakeibo-transactions.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){KakeiboMessage.notify('CSVを出力できませんでした：'+e.message);}}
    function renderSettings() {

        const count = read(transactionKey, []).length;

        pageArea.innerHTML = `
            <header class="budget-header">

                <h2>設定</h2>
                <p>Make it yours</p>

            </header>

            <section class="settings-profile">

                <h3>My Kakeibo</h3>

                <p>わたしの家計簿</p>

                <small>登録済み取引 ${count}件</small>

            </section>

            <h3 class="budget-section-title">
                データ管理
            </h3>

            <div class="settings-card">

                <div class="budget-help" style="padding:12px 16px;overflow-wrap:anywhere">
                    <strong>保存容量：${storageSummary()}</strong><br><span id="kb-backup-status">${backupStatus()}</span><br>
                    ブラウザ内に保存しています。容量上限は環境によって異なります。端末変更やブラウザデータ消去の前にバックアップしてください。バックアップには個人情報が含まれます。
                </div>
                <button id="settings-csv"
                        class="settings-item">

                    <svg><use href="#icon-upload"/></svg>

                    <span>
                        PayPay CSV取り込み
                        <small>取引履歴を登録する</small>
                    </span>

                    <b>›</b>

                </button>

                <button type="button" id="export-csv" class="settings-item"><svg><use href="#icon-list"/></svg><span>取引CSV出力<small>全期間の取引をExcelで確認</small></span><b>›</b></button>
                <button id="export-backup"
                        class="settings-item">

                    <svg><use href="#icon-wallet"/></svg>

                    <span>
                        バックアップ
                        <small>取引・画像・テーマ・ゴミ箱をまとめて保存する</small>
                    </span>

                    <b>›</b>

                </button>

                <button id="restore-backup"
                        class="settings-item">

                    <svg><use href="#icon-list"/></svg>

                    <span>
                        データの復元
                        <small>バックアップから復元する</small>
                    </span>

                    <b>›</b>

                </button>

                <button id="settings-trash" class="settings-item" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M4 7h16 M9 7V4h6v3 M6 7l1 14h10l1-14 M10 10v7 M14 10v7"/></svg><span>ゴミ箱<small>削除した取引の確認・復元</small></span><b>›</b></button>
                <div id="trash-panel" hidden></div>
                <input type="file"
                       id="backup-file"
                       accept=".json,application/json"
                       hidden>

            </div>

            <h3 class="budget-section-title">
                アプリについて
            </h3>

            <div class="settings-card settings-about">

                <p>My Kakeibo</p>
                <small>Version 1.0.0</small>

                <p>
                    暮らしを、丁寧に。<br>
                    自分らしいお金の管理を。
                </p>

            </div>

            <p class="budget-help">
                データは現在のブラウザに保存されています。
                定期的にバックアップを作成してください。
            </p>
        `;

        Master.mount(pageArea, renderSettings);
        mountRecurring();
        mountGoals();
        HomeWidgets.mount(pageArea);
        KakeiboFonts.mount(pageArea);
        KakeiboIdentity.mount(pageArea);
        KakeiboIcon.mount(pageArea);
        organizeSettings();
        // Cycle distinct theme swatches in visual order; exclude background and text.
        const iconColors = [...new Set(Theme.swatches().slice(1,-1))];
        const iconRows = [...pageArea.querySelectorAll('.settings-item > svg')];
        const paintIcons = () => {
            let index = 0;
            for (const icon of iconRows) {
                if (icon.closest('[hidden]')) continue;
                const color = iconColors[index++ % iconColors.length];
                if (color) icon.style.background = `color-mix(in srgb, ${color} 55%, white)`;
            }
        };
        paintIcons();
        pageArea.querySelectorAll('.settings-item').forEach(button => button.addEventListener('click', paintIcons));

        KakeiboIdentity.apply();
        const trashButton = pageArea.querySelector('#settings-trash');
        const trashPanel = pageArea.querySelector('#trash-panel');
        trashButton.addEventListener('click',()=>{
            trashPanel.hidden = !trashPanel.hidden;
            trashButton.setAttribute('aria-expanded',String(!trashPanel.hidden));
            trashButton.querySelector('b').textContent=trashPanel.hidden?'›':'⌄';
            if(!trashPanel.hidden) {try{window.KakeiboTrash.open(trashPanel);}catch(e){KakeiboMessage.notify(e.message);}}
        });

        pageArea.querySelector("#settings-csv")
            .addEventListener("click", () => {

                document.querySelectorAll(
                    ".action-button"
                )[1].click();

            });

        pageArea.querySelector("#export-csv").addEventListener("click",exportCSV);
        pageArea.querySelector("#export-backup")
            .addEventListener("click", exportBackup);

        const fileInput =
            pageArea.querySelector("#backup-file");

        pageArea.querySelector("#restore-backup")
            .addEventListener("click", () => {
                fileInput.click();
            });

        fileInput.addEventListener("change", () => {

            importBackup(fileInput.files[0]);

            fileInput.value = "";

        });
    }

    document.addEventListener('kakeibo:refresh', event=>{
        if(navButtons[3].classList.contains('active')) {syncMonth();renderBudget();}
        if(!navButtons[4].classList.contains('active')) return;
        if(!['master','theme','restore'].includes(event.detail)) {
            const count=pageArea.querySelector('.settings-profile small');
            if(count) count.textContent=`登録済み取引 ${read(transactionKey, []).length}件`;
            const trash=pageArea.querySelector('#trash-panel');
            if(trash&&!trash.hidden) window.KakeiboTrash.open(trash);
            return;
        }
        const ids=[...pageArea.querySelectorAll('.master-toggle[aria-expanded="true"]')].map(b=>b.getAttribute('aria-controls'));
        const target=pageArea.querySelector('.image-design-tabs [aria-pressed="true"]')?.dataset.target;
        const trashOpen=pageArea.querySelector('#settings-trash')?.getAttribute('aria-expanded')==='true';
        renderSettings();
        for(const id of ids) [...pageArea.querySelectorAll('.master-toggle')].find(b=>b.getAttribute('aria-controls')===id)?.click();
        if(target) [...pageArea.querySelectorAll('.image-design-tabs [data-target]')].find(b=>b.dataset.target===target)?.click();
        if(trashOpen) pageArea.querySelector('#settings-trash')?.click();
    });
    navButtons[3].addEventListener("click", () => {

        syncMonth();
        renderBudget();

    });

    navButtons[4].addEventListener("click", () => {

        renderSettings();

    });

});
