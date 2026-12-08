
document.addEventListener("DOMContentLoaded", () => {

    const storageKey = "my-kakeibo-transactions";

    const expenseCategories = () => Master.names("支出");

    const incomeCategories = () => Master.names("収入");

    const yen = amount =>
        "¥" + amount.toLocaleString("ja-JP");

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

    // CSVを解析する
    function parseCSV(text) {

        text = text.replace(/^\uFEFF/, "");

        const rows = [];
        let row = [];
        let field = "";
        let quoted = false;

        for (let i = 0; i < text.length; i++) {

            const char = text[i];

            if (char === '"') {

                if (quoted && text[i + 1] === '"') {
                    field += '"';
                    i++;
                } else {
                    quoted = !quoted;
                }

            } else if (char === "," && !quoted) {

                row.push(field);
                field = "";

            } else if (
                (char === "\n" || char === "\r")
                && !quoted
            ) {

                if (
                    char === "\r" &&
                    text[i + 1] === "\n"
                ) {
                    i++;
                }

                row.push(field);
                rows.push(row);

                row = [];
                field = "";

            } else {

                field += char;

            }
        }

        if (quoted) {
            throw new Error("CSVの引用符が閉じていません。");
        }

        if (field !== "" || row.length > 0) {
            row.push(field);
            rows.push(row);
        }

        return rows.filter(
            row => row.some(cell => cell.trim() !== "")
        );
    }

    // カンマ付きの金額を数値に変換
    function parseAmount(value) {

        const cleaned = String(value ?? "")
            .replace(/[,¥￥\s]/g, "");

        if (cleaned === "" || cleaned === "-") {
            return 0;
        }

        if (!/^\d+$/.test(cleaned)) {
            throw new Error("金額の形式が不正です。");
        }

        const amount = Number(cleaned);

        if (
            !Number.isSafeInteger(amount) ||
            amount < 0 ||
            amount > 999999999
        ) {
            throw new Error("金額が不正です。");
        }

        return amount;
    }

    // 日付を統一する
    function parseDate(value) {

        const match = String(value).trim().match(
            /^(\d{4})[/-](\d{1,2})[/-](\d{1,2})(?:\s.*)?$/
        );

        if (!match) {
            throw new Error("日付の形式が不正です。");
        }

        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);

        const date = new Date(year, month - 1, day);

        if (
            date.getFullYear() !== year ||
            date.getMonth() + 1 !== month ||
            date.getDate() !== day
        ) {
            throw new Error("存在しない日付です。");
        }

        return [
            year,
            String(month).padStart(2, "0"),
            String(day).padStart(2, "0")
        ].join("-");
    }

    // 店舗名によるカテゴリー自動分類
    function classify(name) {

        const text = name.normalize("NFKC").toLowerCase();

        const rules = [
            {
                category: "衣服・美容",
                pattern: /ユニクロ|uniqlo|無印良品|しまむら|美容室|ネイル|(^|[^a-z])gu([^a-z]|$)/
            },
            {
                category: "日用品",
                pattern: /マツモトキヨシ|マツキヨ|ウエルシア|ウェルシア|スギ薬局|ダイソー|セリア|キャンドゥ|ドラッグ/
            },
            {
                category: "交通費",
                pattern: /タクシー|鉄道|地下鉄|メトロ|suica|pasmo|(^|[^a-z])jr([^a-z]|$)/
            },
            {
                category: "食費",
                pattern: /セブン|ローソン|ファミリーマート|ファミマ|スターバックス|スタバ|starbucks|マクドナルド|すき家|松屋|吉野家|カフェ|スーパー|イオン|西友|ライフ/
            },
            {
                category: "趣味・娯楽",
                pattern: /映画|カラオケ|ゲーム|書店|映画館/
            },
            {
                category: "医療費",
                pattern: /病院|クリニック|歯科/
            }
        ];

        const result = rules.find(
            rule => rule.pattern.test(text)
        );

        return result ? result.category : "その他";
    }

    function getSavedTransactions() {

        const saved = localStorage.getItem(storageKey);
        const data = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(data)) {
            throw new Error("保存データが不正です。");
        }

        return data;
    }

    // PayPayのCSVを家計簿用に変換
    // 保存済み取引を学習元にする。名称変更・バックアップにも追従する。
    function learningKey(item) {
        if (item.source !== "PayPay CSV") return null;
        const raw = item.originalMerchant;
        const name = typeof raw === "string" ? raw.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase() : "";
        const detail = item.originalDetail || "支払い";
        const merchant = name && name !== "-" ? name : (detail === "支払い" ? String(item.name || "").normalize("NFKC").trim().toLowerCase() : detail);
        return merchant ? JSON.stringify([item.type, detail, merchant]) : null;
    }
    function learnedCategories(saved) {
        const map = new Map();
        for (const item of saved) {
            const key = learningKey(item);
            if (!key || !(item.type === "収入" ? incomeCategories() : expenseCategories()).includes(item.category)) continue;
            const rank = Number.isFinite(item.categoryLearnedAt) ? item.categoryLearnedAt : 0;
            const previous = map.get(key);
            if (!previous || rank >= previous.rank) map.set(key, {category:item.category, rank});
        }
        return map;
    }

    // 元の取引日時が秒まで確認できる場合だけ内容一致を判定する。
    function fingerprint(item) {
        const raw = String(item.originalDate || '').normalize('NFKC').trim();
        const m = raw.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})\s+(\d{1,2}):(\d{2}):(\d{2})$/);
        if (!m || +m[4] > 23 || +m[5] > 59 || +m[6] > 59) return null;
        const merchant = String(item.originalMerchant || '').normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
        if (!merchant || merchant === '-') return null;
        return JSON.stringify([m.slice(1).map(Number), merchant, item.originalDetail, item.type, item.amount]);
    }
    function identity(item) {
        return item.transactionNumber && item.source === 'PayPay CSV' ? 'paypay-' + item.transactionNumber : item.id;
    }
    const deletedKey = "my-kakeibo-deleted-paypay";
    function deletedIds() {
        const data = JSON.parse(localStorage.getItem(deletedKey) || "[]");
        if (!Array.isArray(data)) throw new Error("削除履歴が不正です。");
        return new Set(data);
    }
    function convertCSV(text) {

        const rows = parseCSV(text);

        if (rows.length < 2) {
            throw new Error("取引データがありません。");
        }

        const headers = rows[0].map(
            cell => cell.trim()
        );

        const required = [
            "取引日",
            "出金金額（円）",
            "入金金額（円）",
            "取引内容",
            "取引先",
            "取引方法",
            "取引番号"
        ];

        if (
            !required.every(
                name => headers.includes(name)
            )
        ) {
            throw new Error(
                "PayPayのCSV形式と一致しません。"
            );
        }

        const saved = getSavedTransactions();

        const existingIds = new Map(saved.map(item => [identity(item), item]));
        const fingerprints = new Map();
        for (const item of saved) {
            const key = fingerprint(item);
            if (key) fingerprints.set(key, item);
        }
        const learned = learnedCategories(saved);
        const deleted = deletedIds();

        const result = {
            items: [],
            duplicates: 0,
            excluded: 0,
            warnings: []
        };

        rows.slice(1).forEach((row, index) => {

            const get = name =>
                row[headers.indexOf(name)]?.trim() || "";

            try {

                if (row.length !== headers.length) {
                    throw new Error("列数が一致しません。");
                }

                const detail = get("取引内容");
                const number = get("取引番号");

                if (
                    detail === "チャージ" ||
                    detail === "ポイント、残高の獲得"
                ) {
                    result.excluded++;
                    return;
                }

                if (
                    ![
                        "支払い",
                        "送った金額",
                        "受け取った金額"
                    ].includes(detail)
                ) {
                    result.warnings.push(
                        `${index + 2}行目：${detail}（要確認）`
                    );
                    return;
                }

                if (!number || number === "-") {
                    throw new Error("取引番号がありません。");
                }

                const id = "paypay-" + number;


                const type =
                    detail === "受け取った金額"
                    ? "収入" : "支出";

                const outgoing = parseAmount(
                    get("出金金額（円）")
                );

                const incoming = parseAmount(
                    get("入金金額（円）")
                );

                const amount =
                    type === "収入" ? incoming : outgoing;

                if (
                    amount <= 0 ||
                    (type === "収入" && outgoing > 0) ||
                    (type === "支出" && incoming > 0)
                ) {
                    throw new Error("入出金金額を要確認");
                }

                const name = get("取引先") || detail;

                const item = {
                    id,
                    date: parseDate(get("取引日")),
                    name: name === "-" ? detail : name,
                    type,
                    amount,
                    category: detail === "支払い"
                        ? classify(name)
                        : "その他",
                    payment: "PayPay",
                    source: "PayPay CSV",
                    transactionNumber: number,
                    originalDetail: detail,
                    originalMerchant: get("取引先"),
                    originalMethod: get("取引方法"),
                    originalDate: get("取引日"),
                    selected: detail === "支払い"
                };

                if (existingIds.has(id)) {
                    result.duplicates++;
                    const previous = existingIds.get(id);
                    if (previous.amount !== item.amount || previous.type !== item.type) {
                        result.warnings.push(`${index + 2}行目：同じ取引番号で金額または収支区分が異なります（保存済み・先行行を優先）`);
                    }
                    return;
                }
                if (deleted.has(id)) {
                    item.deletedCandidate = true;
                    item.selected = false;
                }
                const key = fingerprint(item);
                if ((key && fingerprints.has(key)) || saved.some(t=>(t.source==='定期取引'||t.recurringOccurrenceId) && window.KakeiboRecurringMatch?.(t,item))) {
                    item.duplicateCandidate = true;
                    item.selected = false;
                }
                if (key) fingerprints.set(key, item);
                if (!(type === "収入" ? incomeCategories() : expenseCategories()).includes(item.category)) item.category="その他";
                 const remembered = learned.get(learningKey(item));
                if (remembered) { item.category = remembered.category; item.learned = true; }
                result.items.push(item);
                existingIds.set(id, item);

            } catch (error) {

                result.warnings.push(
                    `${index + 2}行目：${error.message}`
                );

            }

        });

        return result;
    }

    // CSV取り込み画面
    function openImport() {

        const dialog = document.createElement("dialog");

        dialog.className =
            "transaction-dialog csv-dialog";

        dialog.innerHTML = `
            <div class="form-heading">
                <h2>CSV取り込み</h2>
                <button class="close-form"
                        aria-label="閉じる">×</button>
            </div>

            <p class="csv-subtitle">
                Import your transactions
            </p>

            <div class="csv-brand">
                <strong>PayPay</strong>
                <small>取引履歴のインポート</small>
            </div>

            <div class="csv-upload-area">

                <svg>
                    <use href="#icon-upload"/>
                </svg>

                <p>CSVファイルを選択</p>

                <small>
                    PayPayから取得したCSVに対応
                </small>

                <input type="file"
                       id="paypay-file"
                       accept=".csv,text/csv">

            </div>

            <div id="csv-preview"></div>
        `;

        document.body.appendChild(dialog);

        dialog.querySelector(".close-form")
            .addEventListener("click", () => {
                dialog.close();
            });

        dialog.addEventListener("close", () => {
            dialog.remove();
        });

        const input = dialog.querySelector("#paypay-file");
        const preview = dialog.querySelector("#csv-preview");

        let requestId = 0;

        input.addEventListener("change", async () => {

            const currentRequest = ++requestId;

            preview.innerHTML = "";

            const file = input.files[0];

            if (!file) return;

            try {

                if (file.size > 10 * 1024 * 1024) {
                    throw new Error(
                        "10MB以下のCSVを選択してください。"
                    );
                }

                const buffer = await file.arrayBuffer();

                let text;

                try {
                    text = new TextDecoder(
                        "utf-8", { fatal: true }
                    ).decode(buffer);
                } catch {
                    text = new TextDecoder(
                        "shift_jis"
                    ).decode(buffer);
                }

                if (currentRequest !== requestId) return;

                const result = convertCSV(text);

                renderPreview(result, preview);

            } catch (error) {

                if (currentRequest !== requestId) return;

                preview.textContent = error.message;

            }
        });

        dialog.showModal();
    }

    // 取り込み前の確認画面
    function renderPreview(result, preview) {

        const groups = new Map();
        result.items.forEach((item,index) => {
            const key = learningKey(item);
            const id = key && !item.deletedCandidate && !item.duplicateCandidate ? "merchant:"+key : "individual:"+index;
            if (!groups.has(id)) groups.set(id, []);
            groups.get(id).push(index);
        });
        const rows = [...groups.values()];
        const safe = item => item.originalDetail === "支払い" && !item.duplicateCandidate && !item.deletedCandidate;
        const normalPayment = item => item.originalDetail === "支払い";
        const isOther = item => item.category === "その他";
        let filterMode = "all";
        let pending = null;
        const matchesFor = (index, category) => {
            const item = result.items[index], key = learningKey(item);
            return key ? result.items.filter(i => i !== item && learningKey(i) === key) : [];
        };
        const visible = (item,index) => filterMode === "all" || pending?.index === index || (filterMode === "other" ? isOther(item) : filterMode === "expense" ? item.type === "支出" : filterMode === "income" ? item.type === "収入" : false);
        const expanded = new Set(rows.map((_,i)=>i));
        preview.innerHTML = `
            <h3 class="csv-heading">取り込みプレビュー</h3>
            <div class="csv-summary"><div><small>登録候補</small><strong>${result.items.length}件</strong></div><div><small>重複</small><strong>${result.duplicates}件</strong></div><div><small>対象外</small><strong>${result.excluded}件</strong></div></div>
            <div id="csv-review-count" class="csv-summary"></div>
            <p class="csv-note">送金・受取、重複候補、削除済みは個別確認が必要です。<br>重複候補：${result.items.filter(i=>i.duplicateCandidate).length}件 ／ 削除済み：${result.items.filter(i=>i.deletedCandidate).length}件</p>
            <div class="csv-group-controls"><button type="button" data-filter="all" aria-pressed="true">すべて</button><button type="button" data-filter="expense" aria-pressed="false">支出のみ</button><button type="button" data-filter="income" aria-pressed="false">収入のみ</button><button type="button" data-filter="other" aria-pressed="false">その他のみ</button></div>
            <div id="csv-groups" class="csv-preview-list"></div>
            ${result.warnings.length ? `<details class="csv-warning"><summary>読み込みできなかった行：${result.warnings.length}件（登録対象外）</summary>${result.warnings.map(m=>`<p>${escapeHTML(m)}</p>`).join("")}</details>` : ""}
            <div id="csv-total" class="csv-total"></div>
            <div class="csv-selection-controls" style="display:flex;flex-direction:column;gap:0;margin:8px 0;">
                <label class="csv-bulk-inline" style="display:flex;align-items:center;justify-content:flex-start;gap:6px;padding:0;min-height:24px;margin:0;cursor:pointer"><input style="position:static;flex:0 0 auto;width:16px;height:16px;margin:0;align-self:center;cursor:pointer" type="checkbox" id="csv-select-all"> <span>すべて選択</span></label>
                <label class="csv-bulk-inline" style="display:flex;align-items:center;justify-content:flex-start;gap:6px;padding:0;min-height:24px;margin:0;cursor:pointer"><input style="position:static;flex:0 0 auto;width:16px;height:16px;margin:0;align-self:center;cursor:pointer" type="checkbox" id="csv-select-normal"> <span>通常の支払いを一括選択</span></label>
                <small id="csv-normal-unavailable" role="status" style="color:var(--kb-role-danger-ink,var(--brown));font-size:0.8em;line-height:1.5;margin:2px 0 4px" hidden>通常の支払いに該当する取引がありません。</small>
                <small class="csv-note">絞り込みに関係なく全登録候補が対象です。重複候補・削除済み・送金・受取は登録前に確認してください。</small>
            </div><button id="confirm-import" class="save-transaction">取り込む</button>`;
        const confirmButton = preview.querySelector("#confirm-import");
        const list = preview.querySelector("#csv-groups");
        const options = (item, value) => (item.type === "収入" ? incomeCategories() : expenseCategories()).map(c=>`<option value="${escapeHTML(c)}" ${c===value?"selected":""}>${escapeHTML(c)}</option>`).join("");
        function updateTotal() {
            const selected = result.items.filter(i=>i.selected);
            const sum = type=>selected.filter(i=>i.type===type).reduce((a,i)=>a+i.amount,0);
            preview.querySelector("#csv-total").innerHTML = `<p>支出合計：${yen(sum("支出"))}</p><p>収入合計：${yen(sum("収入"))}</p>`;
            const syncCheck = (id, items) => {
                const box = preview.querySelector(id);
                const count = items.filter(i=>i.selected).length;
                box.disabled = items.length === 0;
                box.title = items.length ? "" : "対象の取引はありません";
                box.checked = items.length > 0 && count === items.length;
                box.indeterminate = count > 0 && count < items.length;
            };
            syncCheck("#csv-select-all", result.items);
            const normalItems = result.items.filter(normalPayment);
            syncCheck("#csv-select-normal", normalItems);
            preview.querySelector("#csv-normal-unavailable").hidden = normalItems.length > 0;
            confirmButton.textContent = `${selected.length}件の取引を取り込む`;
            confirmButton.disabled = !selected.length;
            const count = result.items.filter(isOther).length;
            preview.querySelector("#csv-review-count").innerHTML = `<div><small>分類済み</small><strong>${result.items.length-count}件</strong></div><div><small>その他</small><strong>${count}件</strong></div>`;
        }
        function renderGroups() {
            list.innerHTML = rows.map((indices,g)=>{
                const shown = indices.filter(i=>visible(result.items[i],i));
                if (!shown.length) return "";
                const items = shown.map(i=>result.items[i]);
                const first=items[0], bulk=items.every(safe);
                const total=items.reduce((a,i)=>a+i.amount,0);
                return `<section class="csv-group"><div class="csv-group-head"><input type="checkbox" data-group-check="${g}" aria-label="グループの取り込み対象" ${items.every(i=>i.selected)?"checked":""}><div><strong>${escapeHTML(first.name)}</strong><small>${items.length}件・${first.type} ${items.some(isOther)?"・その他あり":"・分類済み"}</small></div><strong>${yen(total)}</strong></div>
                <details data-group-details="${g}" ${expanded.has(g)||!bulk?"open":""}><summary>個別取引を確認</summary>${shown.map(index=>{const item=result.items[index];return `<div class="csv-preview-item"><input type="checkbox" data-check="${index}" aria-label="取り込み対象" ${item.selected?"checked":""}><div class="csv-item-detail"><strong>${escapeHTML(item.name)}</strong><small>${item.date}・${escapeHTML(item.originalDetail)}${item.learned?"・学習済み":""}${item.deletedCandidate?"・削除済み":""}${item.duplicateCandidate?"・重複候補":""}</small><select data-category="${index}" aria-label="カテゴリー">${options(item,item.category)}</select><select data-payment="${index}" aria-label="支払方法">${Master.payments().map(p=>`<option value="${escapeHTML(p)}" ${p===item.payment?"selected":""}>${escapeHTML(p)}</option>`).join("")}</select>${pending?.index===index?`<label class="csv-bulk-inline"><input type="checkbox" data-apply-category="${index}"> <span>今後この項目を「${escapeHTML(item.category)}」に変更する（今回の他${matchesFor(index,item.category).length}件にも適用）</span></label><button type="button" class="csv-bulk-dismiss" data-dismiss-category>この取引だけ変更</button>`:""}</div><span class="csv-item-amount">${item.type==="収入"?"+":"−"}${yen(item.amount)}</span></div>`}).join("")}</details></section>`;
            }).join("") || '<p class="csv-note">表示対象の取引はありません。</p>';
            list.querySelectorAll("[data-group-check]").forEach(el=>{const items=rows[+el.dataset.groupCheck].filter(i=>visible(result.items[i],i)).map(i=>result.items[i]);el.indeterminate=items.some(i=>i.selected)&&!items.every(i=>i.selected);});
            updateTotal();
        }
        function rememberOpen(){list.querySelectorAll("[data-group-details]").forEach(el=>{if(el.open)expanded.add(+el.dataset.groupDetails);else expanded.delete(+el.dataset.groupDetails);});}
        function changeCategory(items,category){const stamp=Date.now();items.forEach(i=>{i.category=category;i.categoryLearnedAt=stamp;i.learned=false;});}
        list.addEventListener("change", e=>{
            const el=e.target,d=el.dataset;rememberOpen();
            if(d.groupCheck!==undefined) rows[+d.groupCheck].filter(i=>visible(result.items[i],i)).forEach(i=>result.items[i].selected=el.checked);
            else if(d.check!==undefined) result.items[+d.check].selected=el.checked;
            else if(d.category!==undefined){const index=+d.category,item=result.items[index];changeCategory([item],el.value);pending={index}; if(pending) expanded.add(rows.findIndex(indices=>indices.includes(index)));}
            else if(d.applyCategory!==undefined && el.checked){const index=+d.applyCategory;if(pending?.index!==index)return;const item=result.items[index];changeCategory(matchesFor(index,item.category),item.category);pending=null;}
            else if(d.payment!==undefined) result.items[+d.payment].payment=el.value;
            else return;
            renderGroups();
        });
        preview.querySelectorAll("[data-filter]").forEach(el=>el.addEventListener("click",()=>{rememberOpen();pending=null;filterMode=el.dataset.filter;preview.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b===el)));renderGroups();}));
        list.addEventListener("click",e=>{if(e.target.closest("[data-dismiss-category]")){rememberOpen();pending=null;renderGroups();}});
        function setSelection(normal, checked){
            rememberOpen();
            result.items.forEach(i=>{if(!normal || normalPayment(i)) i.selected=checked;});
            renderGroups();
        }
        preview.querySelector("#csv-select-all").addEventListener("change",e=>setSelection(false,e.target.checked));
        preview.querySelector("#csv-select-normal").addEventListener("change",e=>setSelection(true,e.target.checked));
        renderGroups();

        confirmButton.addEventListener("click", async () => {

            try {

                const saved = getSavedTransactions();

                const ids = new Set(
                    saved.map(identity)
                );

                const deleted = deletedIds();
                const selected = result.items
                    .filter(item =>
                        item.selected && !ids.has(identity(item)) && (!deleted.has(identity(item)) || item.deletedCandidate)
                    )
                    .map(({ selected, learned, duplicateCandidate, deletedCandidate, ...item }) => ({...item, categoryLearnedAt: item.categoryLearnedAt || (learned ? 0 : Date.now())}));

                if (!selected.length) {
                    KakeiboMessage.notify("新規取引がありません。");
                    return;
                }

                const latestKeys = new Set(saved.map(fingerprint).filter(Boolean));
                const possible = selected.filter(item => latestKeys.has(fingerprint(item)) || saved.some(t=>(t.source==='定期取引'||t.recurringOccurrenceId) && window.KakeiboRecurringMatch?.(t,item))).length;
                const restored = selected.filter(item => deleted.has(identity(item)));
                if (!await KakeiboMessage.confirm(
                    `${selected.length}件の取引を登録しますか？` + (possible ? `\n保存済み取引と内容が一致する候補が${possible}件あります。別取引であることを確認してください。` : '') + (restored.length ? `\n削除済みの${restored.length}件を再登録します。` : '')
                )) {
                    return;
                }

                if(JSON.stringify(getSavedTransactions())!==JSON.stringify(saved)||JSON.stringify([...deletedIds()])!==JSON.stringify([...deleted]))throw Error('確認中に取引データが変更されました。CSVを選択し直してください。');
                const trashKey = "my-kakeibo-trash";
                const trash = JSON.parse(localStorage.getItem(trashKey) || "[]");
                if (!Array.isArray(trash)) throw new Error("ゴミ箱データが不正です。");
                const restoredIds = new Set(restored.map(identity));
                restored.forEach(item => deleted.delete(identity(item)));
                const changes = {[storageKey]: [...saved,...selected], [deletedKey]: [...deleted], [trashKey]: trash.filter(e=>!restoredIds.has(identity(e.item)))};
                const previous = Object.keys(changes).map(key=>[key,localStorage.getItem(key)]);
                try { for (const [key,value] of Object.entries(changes)) localStorage.setItem(key,JSON.stringify(value)); }
                catch(error) { for(const [key,value] of previous) { if(value===null) localStorage.removeItem(key); else localStorage.setItem(key,value); } throw error; }


                // 既存の明細・集計機能に反映する
                preview.closest("dialog")?.close();
                window.KakeiboView.refresh();
                KakeiboMessage.notify(`${selected.length}件の取り込みが完了しました。`);

            } catch (error) {

                KakeiboMessage.notify(
                    "保存できませんでした：" + error.message
                );

            }
        });

        updateTotal();
    }

    // ホームのCSV取込みボタン
    const actionButtons =
        document.querySelectorAll(".action-button");

    actionButtons[1].addEventListener("click", openImport);

});
