
document.addEventListener("DOMContentLoaded", () => {

    const storageKey = "my-kakeibo-transactions";

    const pageArea = document.querySelector(".sub-page");
    const navButtons = document.querySelectorAll(".bottom-nav button");
    const actionButtons = document.querySelectorAll(".action-button");

    const expenseCategories = () => Master.names("支出");

    const incomeCategories = () => Master.names("収入");

    let selectedDate = new Date();
    selectedDate.setDate(1);

    let selectedType = "すべて";
    let selectedCategory = "";
    let searchWord = "";
    let advanced = {scope:"month",from:"",to:"",payment:"",min:"",max:""};
    let advancedOpen = false;
    function searchError(){
        if(detailMode!=="calendar" && advanced.scope==="range" && advanced.from && advanced.to && advanced.from>advanced.to) return "開始日は終了日以前にしてください。";
        if(advanced.min!=="" && advanced.max!=="" && parseMoney(advanced.min)>parseMoney(advanced.max)) return "最低金額は最高金額以下にしてください。";
        return "";
    }
    const modeKey = "my-kakeibo-detail-mode";
    let detailMode = localStorage.getItem(modeKey) === "calendar" ? "calendar" : "list";
    document.addEventListener("kakeibo:refresh", e=>{if(e.detail==="restore") detailMode=localStorage.getItem(modeKey)==="calendar"?"calendar":"list";});
    let calendarDay = null;
    function activeDay() {
        const today = dateString(new Date());
        if (!calendarDay || calendarDay.slice(0,7) !== monthKey()) {
            calendarDay = today.slice(0,7) === monthKey() ? today : monthKey()+"-01";
        }
        return calendarDay;
    }
    function renderCalendar() {
        const area = pageArea.querySelector("#detail-calendar");
        if (!area) return;
        const year=selectedDate.getFullYear(), month=selectedDate.getMonth();
        const offset=new Date(year,month,1).getDay(), count=new Date(year,month+1,0).getDate();
        const today=dateString(new Date()), active=activeDay(), totals=new Map();
        for(const item of getMonthlyTransactions()) {
            const t=totals.get(item.date)||{income:0,expense:0};
            if(item.type==="収入") t.income+=item.amount; else if(item.type==="支出") t.expense+=item.amount;
            totals.set(item.date,t);
        }
        area.innerHTML=`<div class="calendar-card"><div class="calendar-grid">${["日","月","火","水","木","金","土"].map((d,i)=>`<span class="calendar-weekday weekday-${i}">${d}</span>`).join("")}${Array.from({length:Math.ceil((offset+count)/7)*7},(_,i)=>{
            const d=i-offset+1;
            if(d<1||d>count)return '<span class="calendar-blank" aria-hidden="true"></span>';
            const key=monthKey()+"-"+String(d).padStart(2,"0"), t=totals.get(key)||{income:0,expense:0};
            return `<button type="button" class="calendar-day ${key===active?"calendar-selected":""} ${key===today?"calendar-today":""}" data-calendar-day="${key}" aria-pressed="${key===active}" ${key===today?'aria-current="date"':''} aria-label="${d}日 収入${yen(t.income)} 支出${yen(t.expense)}"><span class="calendar-number">${d}</span>${t.income?`<span class="calendar-money calendar-income">+${t.income.toLocaleString("ja-JP")}</span>`:""}${t.expense?`<span class="calendar-money calendar-expense">−${t.expense.toLocaleString("ja-JP")}</span>`:""}</button>`;
        }).join("")}</div><div class="calendar-legend"><span class="calendar-income">＋ 収入</span><span class="calendar-expense">− 支出</span><span>○ 今日</span></div></div><div class="calendar-date-heading"><strong>${month+1}月${Number(active.slice(-2))}日の取引</strong><button type="button" id="calendar-add">＋ 取引を追加</button></div><p class="calendar-filter-note">カレンダーの金額は全取引の合計です。下の明細には検索・絞り込みが適用されます。</p>`;
        area.querySelectorAll('[data-calendar-day]').forEach(b=>b.onclick=()=>{calendarDay=b.dataset.calendarDay;renderCalendar();renderList();area.querySelector('[data-calendar-day="'+calendarDay+'"]')?.focus({preventScroll:true});});
        area.querySelector('#calendar-add').onclick=()=>openForm(null,activeDay());
    }

    const yen = amount =>
        "¥" + amount.toLocaleString("ja-JP");

    function escapeHTML(value) {
        return String(value ?? "").replace(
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

    function getTransactions() {

        const data = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
        );

        if (!Array.isArray(data)) {
            throw new Error("保存データが不正です。");
        }

        return data;
    }

    function saveTransactions(data) {

        localStorage.setItem(
            storageKey,
            JSON.stringify(data)
        );
    }

    const trashKey = "my-kakeibo-trash";
    const deletedKey = "my-kakeibo-deleted-paypay";
    const identity = item => item.source === "PayPay CSV" && item.transactionNumber ? "paypay-" + item.transactionNumber : item.id;
    function readList(key) {
        const value = JSON.parse(localStorage.getItem(key) || "[]");
        if (!Array.isArray(value)) throw new Error("保存データが不正です。");
        return value;
    }
    function writeAll(changes) {
        const old = Object.keys(changes).map(key => [key, localStorage.getItem(key)]);
        try { for (const [key,value] of Object.entries(changes)) localStorage.setItem(key, JSON.stringify(value)); }
        catch (error) { for (const [key,value] of old) { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key,value); } throw error; }
    }
    function restore(id) {
        const trash = readList(trashKey), entry = trash.find(e => e.item.id === id);
        if (!entry) throw new Error("取引が見つかりません。");
        const data = getTransactions(), item = entry.item;
        if (data.some(e => identity(e) === identity(item))) throw new Error("同じ取引がすでに登録されています。");
        if (!Master.names(item.type).includes(item.category) || !Master.payments().includes(item.payment)) throw new Error("元のカテゴリーまたは支払方法がありません。設定で再追加してください。");
        writeAll({[storageKey]: [...data,item], [trashKey]:trash.filter(e=>e!==entry), [deletedKey]:readList(deletedKey).filter(v=>v!==identity(item))});
    }
    function toast(id) {
        document.querySelector('.trash-toast')?.remove();
        const el=document.createElement('div'); el.className='trash-toast';
        el.setAttribute('role','status'); el.innerHTML='取引を削除しました <button type="button">元に戻す</button>';
        document.body.append(el);
        const timer=setTimeout(()=>el.remove(),8000);
        el.querySelector('button').onclick=()=>{try {restore(id);clearTimeout(timer);el.remove();refreshScreens();} catch(e){KakeiboMessage.notify(e.message);}};
    }
    window.KakeiboTrash = {
        count:()=>readList(trashKey).length,
        open(panel) {
            function render() {
                const entries=readList(trashKey);
                panel.innerHTML=entries.length ? entries.map((e,i)=>`<div class="trash-entry"><strong>${escapeHTML(e.item.name)}</strong><small>${escapeHTML(e.item.date)} ｜ ${escapeHTML(e.item.category)} ｜ ${escapeHTML(e.item.type)}</small><span>${yen(e.item.amount)}</span><div><button type="button" data-restore="${i}">復元する</button> <button type="button" data-purge="${i}">完全削除</button></div></div>`).join('') : '<p class="no-data">ゴミ箱は空です</p>';
                panel.querySelectorAll('[data-restore]').forEach(b=>b.onclick=()=>{try{restore(entries[+b.dataset.restore].item.id);refreshScreens();}catch(e){KakeiboMessage.notify(e.message);}});
                panel.querySelectorAll('[data-purge]').forEach(b=>b.onclick=async ()=>{if(!await KakeiboMessage.confirm('完全に削除しますか？ 元に戻せません。'))return;try{const id=entries[+b.dataset.purge].item.id;localStorage.setItem(trashKey,JSON.stringify(readList(trashKey).filter(e=>e.item.id!==id)));render();}catch(e){KakeiboMessage.notify(e.message);}});
            }
            render();
        }
    };

    function dateString(date) {

        return [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");
    }

    function monthKey() {
        return dateString(selectedDate).slice(0, 7);
    }

    function monthLabel() {

        return selectedDate.getFullYear() + "年" +
            (selectedDate.getMonth() + 1) + "月";
    }

    function syncMonth() {
        const [year, month] = window.KakeiboView.initialMonth();
        selectedDate = new Date(year, month - 1, 1);
    }

    function getMonthlyTransactions() {

        return getTransactions().filter(item =>
            item.date.slice(0, 7) === monthKey()
        );
    }

    function getCategories() {

        if (selectedType === "収入") {
            return incomeCategories();
        }

        if (selectedType === "支出") {
            return expenseCategories();
        }

        return [...new Set([
            ...expenseCategories(),
            ...incomeCategories()
        ])];
    }

    // 取引明細画面

    function renderTransactions() {

        const items = getMonthlyTransactions();

        const income = items
            .filter(item => item.type === "収入")
            .reduce((sum, item) => sum + item.amount, 0);

        const expense = items
            .filter(item => item.type === "支出")
            .reduce((sum, item) => sum + item.amount, 0);

        pageArea.innerHTML = `

            <header class="analysis-header">
                <h2>取引明細</h2>
                <p>Every little moment</p>
            </header>

            <div class="analysis-month real-month">

                <button id="detail-prev"
                        aria-label="前月">‹</button>

                <span>${monthLabel()}</span>

                <button id="detail-next"
                        aria-label="翌月">›</button>

            </div>

            <section class="detail-summary">

                <div>
                    <small>収入</small>
                    <strong class="income-text">
                        ${yen(income)}
                    </strong>
                </div>

                <div>
                    <small>支出</small>
                    <strong>${yen(expense)}</strong>
                </div>

                <div class="detail-net"><small>収支</small><strong class="${income-expense<0?'detail-net-negative':''}">${income-expense<0?"−":""}${yen(Math.abs(income-expense))}</strong></div>

            </section>

            <button class="detail-add" id="detail-add">

                <svg><use href="#icon-plus"/></svg>

                取引を追加する

            </button>

            <div class="calendar-mode" aria-label="明細の表示形式">
                <button type="button" data-detail-mode="list" aria-pressed="${detailMode === "list"}">一覧表示</button>
                <button type="button" data-detail-mode="calendar" aria-pressed="${detailMode === "calendar"}">カレンダー</button>
            </div>
            <div class="analysis-tabs">

                ${["すべて", "支出", "収入"].map(type => `
                    <button data-detail-type="${type}"
                        class="${selectedType === type
                            ? "selected" : ""}">
                        ${type}
                    </button>
                `).join("")}

            </div>

            <div class="detail-filters">

                <select id="detail-category"
                        aria-label="カテゴリー">

                    <option value="">全カテゴリー</option>

                    ${getCategories().map(category => `
                        <option value="${escapeHTML(category)}"
                            ${selectedCategory === category
                                ? "selected" : ""}>
                            ${escapeHTML(category)}
                        </option>
                    `).join("")}

                </select>
                <div class="kb-history-search">                <input type="search"
                       id="detail-search"
                       placeholder="店舗名・取引名を検索"
                       aria-label="取引を検索"
                       value="${escapeHTML(searchWord)}">

<select id="detail-history" aria-label="取引履歴から選択"><option value="">履歴から選択（入力不要）</option></select></div>

            </div>

            <details class="detail-advanced" ${advancedOpen?"open":""}>
                <summary>詳細条件</summary>
                <label>検索期間<select id="search-scope" ${detailMode==="calendar"?"disabled":""}>${[["month","選択月"],["all","全期間"],["range","期間指定"]].map(([v,n])=>`<option value="${v}" ${advanced.scope===v?"selected":""}>${n}</option>`).join("")}</select></label>
                <div class="search-pair" id="search-dates" ${advanced.scope!=="range"||detailMode==="calendar"?"hidden":""}>
                <label>開始日<input type="date" id="search-from" value="${escapeHTML(advanced.from)}"></label><label>終了日<input type="date" id="search-to" value="${escapeHTML(advanced.to)}"></label></div>
                <label>支払方法<select id="search-payment"><option value="">すべて</option>${Master.payments().map(v=>`<option value="${escapeHTML(v)}" ${advanced.payment===v?"selected":""}>${escapeHTML(v)}</option>`).join("")}</select></label>
                <div class="search-pair"><label>最低金額（円）<input type="number" min="0" step="1" id="search-min" value="${escapeHTML(advanced.min)}"></label><label>最高金額（円）<input type="number" min="0" step="1" id="search-max" value="${escapeHTML(advanced.max)}"></label></div>
                <button type="button" id="search-reset">検索条件をリセット</button>
                <p id="search-error" role="alert"></p>
                ${detailMode==="calendar"?"<small>カレンダーでは選択日の取引を検索します。全期間検索は一覧表示で利用できます。</small>":""}
            </details>
            <div id="detail-calendar" ${detailMode === "calendar" ? "" : "hidden"}></div>
            <div id="detail-list"></div>

        `;

        function moveMonth(direction) {

            const next = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + direction, 1);
            window.KakeiboView.setMonth(next.getFullYear(), next.getMonth() + 1);
            syncMonth();

            renderTransactions();
        }

        pageArea.querySelector("#detail-prev")
            .addEventListener("click", () => moveMonth(-1));

        pageArea.querySelector("#detail-next")
            .addEventListener("click", () => moveMonth(1));

        pageArea.querySelector("#detail-add")
            .addEventListener("click", () => {
                openForm(null, detailMode === "calendar" ? activeDay() : null);
            });

        pageArea.querySelectorAll("[data-detail-mode]").forEach(button=>button.onclick=()=>{
            detailMode=button.dataset.detailMode;
            localStorage.setItem(modeKey,detailMode);
            renderTransactions();
        });
        if(detailMode === "calendar") renderCalendar();
        pageArea.querySelectorAll("[data-detail-type]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    selectedType = button.dataset.detailType;
                    selectedCategory = "";

                    renderTransactions();
                });
            });

        const historySelect=pageArea.querySelector('#detail-history');
        function updateHistory(){const counts=new Map();for(const t of getTransactions()){if(selectedType!=='すべて'&&t.type!==selectedType||selectedCategory&&t.category!==selectedCategory)continue;counts.set(t.name,(counts.get(t.name)||0)+1);}historySelect.replaceChildren(new Option('履歴から選択（入力不要）',''));for(const [name] of [...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'ja')))historySelect.add(new Option(name,name));historySelect.value=counts.has(searchWord)?searchWord:'';}
        updateHistory();historySelect.onchange=()=>{searchWord=historySelect.value;pageArea.querySelector('#detail-search').value=searchWord;renderList();};
        pageArea.querySelector("#detail-search")
            .addEventListener("input", event => {

                searchWord = event.target.value;
                updateHistory();renderList();
            });

        pageArea.querySelector("#detail-category")
            .addEventListener("change", event => {

                selectedCategory = event.target.value;
                searchWord="";pageArea.querySelector("#detail-search").value="";updateHistory();renderList();
            });

        const panel=pageArea.querySelector(".detail-advanced");
        panel.addEventListener("toggle",()=>advancedOpen=panel.open);
        for(const key of ["scope","from","to","payment","min","max"]){
            const el=pageArea.querySelector("#search-"+key);
            el.addEventListener("change",()=>{
                if((key==="min"||key==="max") && el.value!=="" && (!Number.isSafeInteger(parseMoney(el.value))||parseMoney(el.value)<0)){el.value=advanced[key];return;}
                advanced[key]=el.value;
                pageArea.querySelector("#search-dates").hidden=advanced.scope!=="range"||detailMode==="calendar";
                renderList();
            });
        }
        pageArea.querySelector("#search-reset").onclick=()=>{advanced={scope:"month",from:"",to:"",payment:"",min:"",max:""};searchWord="";selectedCategory="";selectedType="すべて";renderTransactions();};
        renderList();
    }

    // 取引一覧

    function renderList() {

        const list = pageArea.querySelector("#detail-list");

        const keyword = searchWord
            .normalize("NFKC")
            .toLowerCase()
            .trim();

        const error=searchError();
        pageArea.querySelector("#search-error").textContent=error;
        if(error){list.textContent="検索条件を確認してください。";return;}
        const scope=detailMode==="calendar"?"month":advanced.scope;
        const items = (scope==="month"?getMonthlyTransactions():getTransactions())
            .filter(item => {
                if(scope==="range" && ((advanced.from && item.date<advanced.from)||(advanced.to && item.date>advanced.to)))return false;
                if(advanced.payment && item.payment!==advanced.payment)return false;
                if(advanced.min!=="" && item.amount<parseMoney(advanced.min))return false;
                if(advanced.max!=="" && item.amount>parseMoney(advanced.max))return false;

                const matchesType =
                    selectedType === "すべて" ||
                    item.type === selectedType;

                const matchesCategory =
                    !selectedCategory ||
                    item.category === selectedCategory;

                const matchesSearch =
                    String(item.name)
                        .normalize("NFKC")
                        .toLowerCase()
                        .includes(keyword);

                return (detailMode !== "calendar" || item.date === activeDay()) && matchesType &&
                    matchesCategory &&
                    matchesSearch;
            })
            .sort((a, b) =>
                b.date.localeCompare(a.date)
            );

        const totalIncome=items.reduce((s,x)=>s+(x.type==="収入"?Number(x.amount):0),0);
        const totalExpense=items.reduce((s,x)=>s+(x.type==="支出"?Number(x.amount):0),0);
        const resultSummary=`<div class="search-result-summary"><strong>検索結果：${items.length}件</strong><span>収入 ${yen(totalIncome)}</span><span>支出 ${yen(totalExpense)}</span><span>収支 ${totalIncome-totalExpense<0?"−":""}${yen(Math.abs(totalIncome-totalExpense))}</span></div>`;
        if (!items.length) {

            list.innerHTML = `${resultSummary}
                <div class="detail-empty">

                    <svg><use href="#icon-list"/></svg>

                    <p>該当する取引はありません。</p>

                    <small>
                        日々の記録を少しずつ 𝜗𝜚 𓂃 𓈒𓏸
                    </small>

                </div>
            `;

            return;
        }

        let previousDate = "";

        list.innerHTML = `

            ${resultSummary}
            <button type="button" class="kb-secondary" id="kb-bulk-edit">表示中の取引を一括編集</button>
            <div class="detail-list-card">

                ${items.map((item, index) => {

                    const dateHeading =
                        previousDate !== item.date
                            ? `<div class="detail-date">
                                ${escapeHTML(item.date.replaceAll("-", "/"))}
                               </div>`
                            : "";

                    previousDate = item.date;

                    const color =
                        Master.color(item.category, item.type);

                    return `

                        ${dateHeading}

                        <button class="detail-item"
                                data-edit-index="${index}">

                            <span class="detail-dot"
                                  style="background:${color}">
                            </span>

                            <span class="detail-item-info">

                                <strong>
                                    ${escapeHTML(item.name)}
                                </strong>

                                <small>
                                    ${escapeHTML(item.category)}
                                    ・${escapeHTML(item.payment)}
                                </small>

                            </span>

                            <span class="detail-amount
                                ${item.type === "収入"
                                    ? "income-text" : ""}">

                                ${item.type === "収入"
                                    ? "+" : "−"}${yen(item.amount)}

                            </span>

                            <span class="detail-chevron">›</span>

                        </button>

                    `;

                }).join("")}

            </div>
        `;

        list.querySelector('#kb-bulk-edit').onclick=()=>openBulk(items);
        list.querySelectorAll("[data-edit-index]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    openForm(
                        items[Number(button.dataset.editIndex)]
                    );
                });
            });
    }

    function openBulk(items){
        const dialog=document.createElement('dialog');dialog.className='transaction-dialog';
        dialog.innerHTML=`<div class="form-heading"><h2>取引の一括編集</h2><button type="button" class="close-form" aria-label="閉じる">×</button></div><p class="budget-help">対象を選んでください。収入・支出が混在する場合、カテゴリーは変更できません。</p><label class="kb-bulk-row"><input type="checkbox" data-all>すべて選択</label><div class="kb-bulk-list">${items.map((t,i)=>`<label class="kb-bulk-row"><input type="checkbox" data-index="${i}"><span>${escapeHTML(t.name)}<small>${escapeHTML(t.date)}・${escapeHTML(t.type)}・${escapeHTML(t.category)}</small></span><strong>${yen(t.amount)}</strong></label>`).join('')}</div><form class="goal-form"><label>カテゴリー<select name="category"><option value="">変更しない</option></select></label><label>支払方法<select name="payment"><option value="">変更しない</option>${Master.payments().map(n=>`<option value="${escapeHTML(n)}">${escapeHTML(n)}</option>`).join('')}</select></label><label>支出の種類<select name="cost"><option value="">変更しない</option><option value="fixed">固定費</option><option value="variable">変動費</option><option value="clear">未分類</option></select></label><button class="save-transaction" type="submit" disabled>変更を保存する</button></form>`;
        document.body.append(dialog);const f=dialog.querySelector('form'),checks=[...dialog.querySelectorAll('[data-index]')],all=dialog.querySelector('[data-all]'),sel=()=>checks.filter(c=>c.checked).map(c=>items[+c.dataset.index]);
        function update(){const chosen=sel(),types=new Set(chosen.map(t=>t.type)),cat=f.elements.category,prev=cat.value;cat.innerHTML='<option value="">変更しない</option>'+(types.size===1?Master.names(chosen[0].type).map(n=>`<option value="${escapeHTML(n)}">${escapeHTML(n)}</option>`).join(''):'');cat.value=[...cat.options].some(o=>o.value===prev)?prev:'';cat.disabled=types.size!==1;f.elements.cost.disabled=!(types.size===1&&types.has('支出'));if(f.elements.cost.disabled)f.elements.cost.value='';f.querySelector('button').disabled=!chosen.length;all.checked=chosen.length===checks.length;all.indeterminate=chosen.length>0&&chosen.length<checks.length;}
        checks.forEach(c=>c.onchange=update);all.onchange=()=>{checks.forEach(c=>c.checked=all.checked);update();};dialog.querySelector('.close-form').onclick=()=>dialog.close();dialog.addEventListener('close',()=>dialog.remove());
        f.onsubmit=async e=>{e.preventDefault();const chosen=sel(),ids=new Set(chosen.map(t=>t.id)),cat=f.elements.category.value,pay=f.elements.payment.value,cost=f.elements.cost.value;if(!ids.size||(!cat&&!pay&&!cost)){KakeiboMessage.notify('変更項目を選択してください。');return;}if(!await KakeiboMessage.confirm(`${ids.size}件の取引を変更しますか？`))return;try{const data=getTransactions(),current=data.filter(t=>ids.has(t.id));if(current.length!==ids.size||chosen.some(t=>JSON.stringify(t)!==JSON.stringify(current.find(x=>x.id===t.id))))throw Error('対象取引が変更されています。画面を開き直してください。');if(cat&&current.some(t=>!Master.names(t.type).includes(cat))||pay&&!Master.payments().includes(pay))throw Error('カテゴリーまたは支払方法が変更されています。');saveTransactions(data.map(t=>ids.has(t.id)?{...t,...(cat?{category:cat,...(t.source==='PayPay CSV'?{categoryLearnedAt:Date.now()}:{})}:{}),...(pay?{payment:pay}:{}),...(cost?{costType:cost==='clear'?'':cost}:{})}:t));dialog.close();refreshScreens();KakeiboMessage.notify('変更を保存しました。');}catch(e){KakeiboMessage.notify(e.message);}};
        update();dialog.showModal();
    }

    // 保存後に各画面を更新

    function refreshScreens() { window.KakeiboView.refresh(); }
    document.addEventListener('kakeibo:refresh',()=>{
        if(navButtons[1].classList.contains('active')) {syncMonth();renderTransactions();}
    });

    // 手動登録・編集フォーム

    function openForm(item = null, preferredDate = null, seed = null) {

        const editing = item !== null;

        let type = item?.type || seed?.type || "支出";

        const today = dateString(new Date());

        const initialDate = editing
            ? item.date
            : preferredDate || (monthKey() === today.slice(0, 7)
                ? today
                : dateString(selectedDate));

        const dialog = document.createElement("dialog");

        dialog.className = "transaction-dialog";

        dialog.innerHTML = `

            <div class="form-heading">

                <h2>
                    ${editing ? "取引を編集" : "取引を追加"}
                </h2>

                <button type="button"
                        class="close-form"
                        aria-label="閉じる">×</button>

            </div>

            <p class="form-subtitle">
                ${editing
                    ? "Edit your record"
                    : "Make a little record"}
            </p>

            <form id="transaction-form">

                <div class="form-type">

                    <button type="button"
                            data-form-type="支出">
                        支出
                    </button>

                    <button type="button"
                            data-form-type="収入">
                        収入
                    </button>

                </div>

                <label for="transaction-date">日付</label>

                <input type="date"
                       id="transaction-date"
                       value="${escapeHTML(initialDate)}"
                       required>

                <label for="transaction-name">取引名</label>

                <input type="text"
                       id="transaction-name"
                       placeholder="例：カフェ、スーパー"
                       maxlength="100"
                       value="${escapeHTML(item?.name || seed?.name || "")}" list="kb-name-suggestions"
                       required>

                <label for="transaction-amount">金額（円）</label>

                <input type="number"
                       id="transaction-amount"
                       placeholder="0"
                       min="1"
                       max="999999999"
                       step="1"
                       inputmode="numeric"
                       value="${item?.amount || seed?.amount || ""}"
                       required>

                <label for="transaction-category">
                    カテゴリー
                </label>

                <select id="transaction-category" required></select>
                <div class="transaction-choice-grid category-choices" role="group" aria-label="カテゴリー"></div>

                <label id="kb-cost-label" for="kb-cost-type">支出の種類</label>
                 <select id="kb-cost-type"><option value="">未分類</option><option value="fixed">固定費</option><option value="variable">変動費</option></select>
                 <label for="transaction-payment">
                    支払い方法
                </label>

                <select id="transaction-payment">

                    ${[...new Set([
                        ...Master.payments(),
                        ...(item?.payment ? [item.payment] : [])
                    ])].map(payment => `

                        <option value="${escapeHTML(payment)}"
                            ${payment === (item?.payment || seed?.payment)
                                ? "selected" : ""}>
                            ${escapeHTML(payment)}
                        </option>

                    `).join("")}

                </select>
                <div class="transaction-choice-grid payment-choices" role="group" aria-label="支払い方法"></div>

                <button type="submit"
                        class="save-transaction">

                    ${editing ? "変更を保存する" : "登録する"}

                </button>

                ${editing ? `

                    <button type="button"
                            id="delete-transaction"
                            class="delete-transaction">

                        この取引を削除する

                    </button>

                ` : ""}

            </form>

        `;

        document.body.appendChild(dialog);

        const form = dialog.querySelector("#transaction-form");
        const names = document.createElement('datalist'); names.id='kb-name-suggestions';
        const counts=new Map(); for(const t of getTransactions()) counts.set(t.name,(counts.get(t.name)||0)+1);
        for(const [name] of [...counts].sort((a,b)=>b[1]-a[1]).slice(0,100)){const option=document.createElement('option');option.value=name;names.append(option);} form.append(names);
        if(editing){const copy=document.createElement('button');copy.type='button';copy.className='kb-secondary';copy.textContent='この取引を複製する';form.append(copy);copy.onclick=()=>{dialog.close();openForm(null,today,item);};}


        const categoryIcons = new Map(Object.entries({"食費": "M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3c-3 4-3 8 0 10h3V3h-3M20 13v8", "交際費": "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-2a7 7 0 0 1 14 0v2M16 3a4 4 0 0 1 0 8M19 14a6 6 0 0 1 3 5v2", "日用品": "M4 8h16l1 13H3L4 8ZM8 8V6a4 4 0 0 1 8 0v2", "交通費": "M6 18l-2 3M18 18l2 3M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6ZM4 11h16M8 15h.01M16 15h.01", "衣服・美容": "M8 3l4 3 4-3 6 5-4 4-2-2v11H8V10l-2 2-4-4 6-5Z", "趣味・娯楽": "M9 18V5l11-2v13M9 18c0 4-7 4-7 0s7-4 7 0ZM20 16c0 4-7 4-7 0s7-4 7 0Z", "医療費": "M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z", "通信費": "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM10 18h4", "住居費": "M3 10l9-7 9 7v11h-6v-7H9v7H3V10Z", "給与": "M3 6h18v12H3zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z", "副収入": "M3 19l6-6 4 4 8-10M15 7h6v6", "その他": "M5 12h.01M12 12h.01M19 12h.01"}));
        const paymentIcons = new Map(Object.entries({"PayPay": "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM10 18h4", "現金": "M3 6h18v12H3zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z", "クレジットカード": "M3 5h18v14H3zM3 10h18M6 15h5", "銀行振込": "M3 8l9-5 9 5H3ZM5 10v8M10 10v8M14 10v8M19 10v8M3 21h18", "電子マネー": "M3 5h18v14H3zM7 12h3M15 9c3 1 3 5 0 6M17 7c5 2 5 8 0 10", "その他": "M5 12h.01M12 12h.01M19 12h.01"}));
        function renderChoices(id, gridClass, isCategory) {
            const select = form.querySelector(id);
            const grid = form.querySelector(gridClass);
            grid.replaceChildren();
            const freq=new Map();for(const t of getTransactions()){if(isCategory&&t.type!==type)continue;const k=isCategory?t.category:t.payment;freq.set(k,(freq.get(k)||0)+1);}
            const ordered=[...select.options].sort((a,b)=>(freq.get(b.value)||0)-(freq.get(a.value)||0));
            for (const option of ordered) {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "transaction-choice";button.dataset.choice="true";
                const icon = document.createElement("span");
                icon.className = "transaction-choice-icon";
                icon.setAttribute("aria-hidden", "true");
                const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
                svg.setAttribute("viewBox", "0 0 24 24");
                const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                path.setAttribute("d", (isCategory && KbChoiceIcons.valid(Master.icon(option.value,type)) ? KbChoiceIcons.paths[Master.icon(option.value,type)] : (isCategory ? categoryIcons : paymentIcons).get(option.value)) || KbChoiceIcons.paths[KbChoiceIcons.auto(option.value)]);
                svg.append(path);
                icon.append(svg);
                const label = document.createElement("span");
                label.textContent = option.textContent.trim();
                if (isCategory) {
                    const color = Master.color(option.value, type);
                    if (/^#[0-9a-f]{6}$/i.test(color)) button.style.setProperty("--choice-color", color);
                }
                button.append(icon, label);
                button.addEventListener("click", () => {
                    select.value = option.value;
                    sync();
                    select.dispatchEvent(new Event("change", {bubbles:true}));
                });
                grid.append(button);
            }
            function sync() {
                Array.from(grid.querySelectorAll("[data-choice]")).forEach((button, i) => {
                    button.setAttribute("aria-pressed", String(ordered[i].value === select.value));
                });
            }
            const add=document.createElement('button');add.type='button';add.className='transaction-choice kb-add-choice';add.textContent='＋ 項目を追加';add.onclick=()=>openChoiceSheet(isCategory,name=>{if(isCategory)updateType(name);else{select.add(new Option(name,name));select.value=name;renderChoices(id,gridClass,false);}});grid.append(add);
            sync();
            select.hidden = true;
        }

        function openChoiceSheet(isCategory,done){
            const sheet=document.createElement('dialog');sheet.className='kb-choice-sheet';const colors=Theme.swatches().slice(0,-1);sheet.innerHTML=`<form class="master-form"><div class="form-heading"><h2>${isCategory?'カテゴリー':'支払方法'}を追加</h2><button type="button" class="close-form" aria-label="閉じる">×</button></div><label>名称<input name="name" required maxlength="40" placeholder="名称を入力"></label>${isCategory?`<div class="master-color-field"><span>カラー</span><div class="master-palette" style="--swatch-count:${colors.length}">${colors.map(c=>`<button type="button" class="master-swatch" data-color="${c}" style="background:${c}" aria-label="${c}" aria-pressed="false"></button>`).join('')}</div><div class="master-color-meta"><label class="master-color-adjust"><i></i>カラーを微調整<input name="color" type="color" value="${colors[2]}" aria-label="カラー"></label><small class="master-color-code"></small></div></div><div class="kb-icon-field"><span>アイコン</span><div class="kb-choice-icon-grid"></div></div>`:''}<p class="kb-sheet-error" role="alert"></p><button class="save-transaction" type="submit">＋ 追加する</button></form>`;
            document.body.append(sheet);const f=sheet.querySelector('form');let chosen='',manual=false;sheet.querySelector('.close-form').onclick=()=>sheet.close();sheet.addEventListener('close',()=>sheet.remove());
            if(isCategory){const color=f.elements.color;const sync=()=>{sheet.querySelector('.master-color-adjust i').style.background=color.value;sheet.querySelector('.master-color-code').textContent=color.value.toUpperCase();sheet.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color.toLowerCase()===color.value.toLowerCase())));};color.oninput=sync;color.onchange=sync;sheet.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{color.value=b.dataset.color;sync();});sync();const grid=sheet.querySelector('.kb-choice-icon-grid');const labels=['住居','食事','日用品','交通','通信','光熱','衣服','医療','娯楽','カフェ','交際','旅行','教育','貯金','カード','ペット','美容','運動','車','音楽','星','ハート','花','月','太陽','葉','雲','しおり','旗','きらめき','笑顔','タグ'];grid.innerHTML=Object.entries(KbChoiceIcons.paths).map(([k,d],i)=>`<button type="button" data-icon="${k}" aria-label="${labels[i]}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></button>`).join('');const draw=()=>{chosen=manual?chosen:KbChoiceIcons.auto(f.elements.name.value);grid.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.icon===chosen)));};f.elements.name.oninput=draw;grid.onclick=e=>{const b=e.target.closest('[data-icon]');if(b){manual=true;chosen=b.dataset.icon;draw();}};draw();}
            f.onsubmit=e=>{e.preventDefault();try{const name=Master.addItem(isCategory?type:'payment',f.elements.name.value,f.elements.color?.value,chosen);done(name);sheet.close();}catch(err){sheet.querySelector('.kb-sheet-error').textContent=err.message;}};sheet.showModal();
        }
        function updateType(category = "") {

            dialog.querySelectorAll("[data-form-type]")
                .forEach(button => {

                    button.classList.toggle(
                        "selected",
                        button.dataset.formType === type
                    );
                });

            const categories = type === "収入"
                ? incomeCategories()
                : expenseCategories();

            const options = [...new Set([
                ...categories,
                ...(category ? [category] : [])
            ])];

            form.querySelector("#transaction-category")
                .innerHTML = options.map(name => `

                    <option value="${escapeHTML(name)}"
                        ${name === category ? "selected" : ""}>
                        ${escapeHTML(name)}
                    </option>

                `).join("");
            renderChoices("#transaction-category", ".category-choices", true);
            form.dataset.transactionType = type;
            form.querySelector('#kb-cost-label').hidden=type!=='支出';form.querySelector('#kb-cost-type').hidden=type!=='支出';
        }

        updateType(item?.category || seed?.category);
        form.querySelector('#kb-cost-type').value=item?.costType || seed?.costType || '';
        renderChoices("#transaction-payment", ".payment-choices", false);

        const nameField=form.querySelector('#transaction-name');const learnedNote=document.createElement('small');learnedNote.className='kb-learned-note';learnedNote.setAttribute('role','status');nameField.after(learnedNote);const norm=v=>String(v??'').normalize('NFKC').trim().toLowerCase();let lastLearned='';
        function learnName(){const name=norm(nameField.value);if(!name||name===lastLearned)return;lastLearned=name;learnedNote.textContent='';const match=getTransactions().map((t,i)=>({t,i})).filter(({t})=>t.type===type&&norm(t.name)===name&&Master.names(type).includes(t.category)&&Master.payments().includes(t.payment)).sort((a,b)=>b.t.date.localeCompare(a.t.date)||b.i-a.i)[0]?.t;if(!match)return;updateType(match.category);form.querySelector('#transaction-payment').value=match.payment;renderChoices('#transaction-payment','.payment-choices',false);learnedNote.textContent='過去の取引からカテゴリー・支払方法を入力しました。';}
        if(!editing){nameField.addEventListener('change',learnName);nameField.addEventListener('blur',learnName);}
        dialog.querySelectorAll("[data-form-type]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    if (type === button.dataset.formType) return;
                    type = button.dataset.formType;

                    updateType();
                });
            });

        dialog.querySelector(".close-form")
            .addEventListener("click", () => dialog.close());

        dialog.addEventListener("close", () => {
            dialog.remove();
        });

        let submitting=false;
        form.addEventListener("submit", async event => {

            event.preventDefault();
            if(submitting)return; submitting=true;

            try {

                const name = form.querySelector(
                    "#transaction-name"
                ).value.trim();

                const amount = parseMoney(
    form.querySelector(
        "#transaction-amount"
    ).value
);

                const date = form.querySelector(
                    "#transaction-date"
                ).value;

                if (
                    !name ||
                    !date ||
                    !Number.isSafeInteger(amount) ||
                    amount <= 0 ||
                    amount > 999999999
                ) {

                    KakeiboMessage.notify("入力内容を確認してください。");
                    return;
                }

                let data = getTransactions();

                const id = editing
                    ? item.id
                    : "manual-" + (
                        globalThis.crypto?.randomUUID?.() ||
                        Date.now() + "-" +
                        Math.random().toString(36).slice(2)
                    );

                const transaction = {

                    ...(editing ? item : {}),

                    id,
                    date,
                    name,
                    type,
                    amount,

                    category: form.querySelector(
                        "#transaction-category"
                    ).value,

                    payment: form.querySelector(
                        "#transaction-payment"
                    ).value,

                    source: item?.source || "手動入力",
                    costType: type==='支出' ? form.querySelector('#kb-cost-type').value : '' 
                };

                if (data.some(t=>t.id!==id && (t.source==='定期取引'||t.recurringOccurrenceId) && window.KakeiboRecurringMatch?.(t,transaction)) && !await KakeiboMessage.confirm('同じ日付・名称・金額・支払方法の定期取引が登録済みです。別の取引として保存しますか？')) return;

                data = getTransactions();
                if(editing && JSON.stringify(data.find(t=>t.id===item.id))!==JSON.stringify(item))throw Error('この取引は別の操作で変更されています。画面を開き直してください。');
                if (editing && item.source === "PayPay CSV") {
                    transaction.originalMerchant = item.originalMerchant ?? item.name;
                    if (item.category !== transaction.category || item.type !== transaction.type) {
                        transaction.categoryLearnedAt = Date.now();
                    }
                }

                if (editing) {

                    const index = data.findIndex(
                        saved => saved.id === item.id
                    );

                    if (index === -1) {
                        throw new Error("取引が見つかりません。");
                    }

                    data[index] = transaction;

                } else {

                    data.push(transaction);
                }

                saveTransactions(data);

                dialog.close();

                refreshScreens();

                KakeiboMessage.notify(editing
                    ? "変更を保存しました。"
                    : "取引を登録しました。"
                );

            } catch (error) {

                KakeiboMessage.notify("保存できませんでした：" + error.message);
            } finally { submitting=false; }
        });

        if (editing) {

            dialog.querySelector("#delete-transaction")
                .addEventListener("click", async () => {

                    if (!await KakeiboMessage.confirm(
                        "この取引を削除しますか？\n" +
                        "ゴミ箱から復元できます。"
                    )) return;

                    try {

                        const latest = getTransactions();
                        if(JSON.stringify(latest.find(t=>t.id===item.id))!==JSON.stringify(item))throw Error("取引が変更されています。画面を開き直してください。");
                        const data = latest
                            .filter(saved =>
                                saved.id !== item.id
                            );

                        const previousMonth =
                            new Date(selectedDate);

                        const id = identity(item);
                        const history = readList(deletedKey);
                        const trash = readList(trashKey).filter(e=>e.item.id!==item.id);
                        writeAll({[storageKey]:data,[trashKey]:[...trash,{item,deletedAt:Date.now()}],[deletedKey]:item.source === "PayPay CSV" ? [...new Set([...history,id])] : history});

                        dialog.close();

                        refreshScreens();

                        selectedDate = previousMonth;

                        if (navButtons[1].classList.contains("active")) {
                            renderTransactions();
                        }

                        toast(item.id);

                    } catch (error) {

                        KakeiboMessage.notify("削除できませんでした：" + error.message);
                    }
                });
        }

        dialog.showModal();
    }

    // 下部メニューの明細ボタン

    navButtons[1].addEventListener("click", () => {

        syncMonth();

        selectedType = "すべて";
        selectedCategory = "";
        searchWord = "";
        advanced={scope:"month",from:"",to:"",payment:"",min:"",max:""};advancedOpen=false;

        renderTransactions();
    });

    // ホームの支出入力ボタン

    actionButtons[0].addEventListener("click", () => {

        syncMonth();

        openForm();
    });

});
