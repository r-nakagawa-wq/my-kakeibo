
document.addEventListener("DOMContentLoaded", () => {

    const transactionKey = "my-kakeibo-transactions";
    const budgetKey = "my-kakeibo-budgets";

    const balanceCard =
        document.querySelector(".balance-card");

    const monthElement =
        document.querySelector(".month-selector span");

    const pageArea =
        document.querySelector(".sub-page");

    const navButtons =
        document.querySelectorAll(".bottom-nav button");

    const homeChart = document.createElement("div");

    homeChart.className =
        "home-expense-chart budget-donut-chart";

    balanceCard.appendChild(homeChart);

    const yen = amount =>
        "¥" + Math.abs(amount).toLocaleString("ja-JP");

    const percent = value =>
        value.toLocaleString("ja-JP", {
            maximumFractionDigits: 1
        }) + "%";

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

    function read(key, fallback) {

        const saved = localStorage.getItem(key);

        return saved === null
            ? fallback
            : JSON.parse(saved);
    }

    // 表示されている年月を取得

    function getMonthKey(element) {

        const match = element?.textContent.match(
            /(\d{4})年\s*(\d{1,2})月/
        );

        if (!match) {

            const now = new Date();

            return now.getFullYear() + "-" +
                String(now.getMonth() + 1)
                    .padStart(2, "0");
        }

        return match[1] + "-" +
            match[2].padStart(2, "0");
    }

    // 月別支出をカテゴリーごとに集計

    function getExpenses(key) {

        const transactions = read(transactionKey, []);

        const grouped = new Map();

        transactions.forEach(item => {

            if (
                !item ||
                item.type !== "支出" ||
                typeof item.date !== "string" ||
                item.date.slice(0, 7) !== key ||
                !Number.isSafeInteger(item.amount) ||
                item.amount <= 0
            ) return;

            const name = item.category || "その他";

            grouped.set(
                name,
                (grouped.get(name) || 0) + item.amount
            );
        });

        return grouped;
    }

    // 月間予算を取得

    function getBudget(key) {

        const budgets = read(budgetKey, {});

        const saved = budgets[key];

        return {

            total:
                Number.isSafeInteger(saved?.total) &&
                saved.total > 0
                    ? saved.total
                    : 0,

            categories: saved?.categories || {}
        };
    }

    // 共通のひし形区切り線

    function decoration() {

        return `

            <div class="home-chart-decoration">

                <svg viewBox="0 0 360 20"
                     preserveAspectRatio="none"
                     aria-hidden="true">

                    <path
                        d="M0 10H171
                           M189 10H360
                           M180 5l4 5-4 5-4-5z"
                        class="home-chart-line"
                    />

                </svg>

            </div>
        `;
    }

    // グラフのラベル位置を調整

    function arrangeLabels(items) {

        items.sort((a, b) => a.y - b.y);

        const minY = 25;
        const maxY = 285;
        const spacing = 48;

        items.forEach((item, index) => {

            item.labelY = Math.max(
                minY,
                Math.min(maxY, item.y)
            );

            if (index > 0) {

                item.labelY = Math.max(
                    item.labelY,
                    items[index - 1].labelY + spacing
                );
            }
        });

        if (
            items.length &&
            items[items.length - 1].labelY > maxY
        ) {

            items[items.length - 1].labelY = maxY;

            for (let i = items.length - 2; i >= 0; i--) {

                items[i].labelY = Math.min(
                    items[i].labelY,
                    items[i + 1].labelY - spacing
                );
            }
        }

        return items;
    }

    // 円グラフの共通生成処理

    function createDonut(items, options) {

        const cx = 180;
        const cy = 155;
        const radius = options.mode === "budget" ? 85 : 76;
        const ringWidth = options.mode === "budget" ? 28 : 34;

        const circumference =
            2 * Math.PI * radius;

        const total = items.reduce(
            (sum, item) => sum + item.weight,
            0
        );

        let start = 0;

        const labels = [];

        function arc(color, length, offset) {

            if (length <= 0) return "";

            return `

                <circle
                    cx="${cx}"
                    cy="${cy}"
                    r="${radius}"
                    fill="none"
                    stroke="${color}"
                    stroke-width="${ringWidth}"
                    stroke-linecap="butt"
                    stroke-dasharray="
                        ${length}
                        ${circumference - length}"
                    stroke-dashoffset="${offset}"
                    transform="rotate(-90 ${cx} ${cy})"
                />

            `;
        }

        const segments = items.map(item => {

            const ratio = item.weight / total;

            const length = ratio * circumference;

            const gap = items.length === 1
                ? 0
                : Math.min(9, length * 0.25);

            const visibleLength = length - gap;

            const offset =
                -start * circumference - gap / 2;

            const angle =
                (start + ratio / 2) *
                Math.PI * 2 - Math.PI / 2;

            labels.push({

                ...item,

                share: ratio * 100,

                x: cx + Math.cos(angle) * 93,

                y: cy + Math.sin(angle) * 93,

                side: Math.cos(angle) >= 0
                    ? "right" : "left"
            });

            let markup;

            if (options.mode === "budget") {

                // 淡い色：カテゴリー予算全体

                markup = arc(
                    item.light,
                    visibleLength,
                    offset
                );

                // 濃い色：使用済みの割合

                const usedRatio = Math.max(
                    0,
                    Math.min(item.usedRatio, 1)
                );

                markup += arc(
                    item.color,
                    visibleLength * usedRatio,
                    offset
                );

            } else {

                // 分析画面は従来の支出内訳

                markup = arc(
                    item.color,
                    visibleLength,
                    offset
                );
            }

            start += ratio;

            return markup;

        }).join("");

        // ラベルの重なり防止

        const visibleLabels = ["left", "right"]
            .flatMap(side =>

                labels.filter(item =>
                    item.side === side &&
                    item.share >= 3
                )
                .sort((a, b) => b.weight - a.weight)
                .slice(0, options.compact ? 0 : 4)
            );

        const hiddenLabels = labels.filter(
            item => !visibleLabels.includes(item) || shortName(item.name) !== item.name
        );

        function shortName(name) {
            const chars = Array.from(name);
            return chars.length > 5 ? chars.slice(0, 4).join("") + "…" : name;
        }

        const arranged = [

            ...arrangeLabels(
                visibleLabels.filter(
                    item => item.side === "left"
                )
            ),

            ...arrangeLabels(
                visibleLabels.filter(
                    item => item.side === "right"
                )
            )
        ];

        const labelMarkup = arranged.map(item => {

            const right = item.side === "right";

            const bendX = right ? 283 : 77;

            const endX = right ? 355 : 5;

            const anchor = right ? "end" : "start";

            return `

                <path
                    d="M${item.x} ${item.y}
                       H${right ? 275 : 85}
                       L${bendX} ${item.labelY}
                       H${endX}"
                    class="home-chart-line"
                />

                <text
                    x="${endX}"
                    y="${item.labelY - 8}"
                    text-anchor="${anchor}"
                    class="home-chart-label">

                    ${escapeHTML(shortName(item.name))}

                </text>

                <text
                    x="${endX}"
                    y="${item.labelY + 14}"
                    text-anchor="${anchor}"
                    class="home-chart-percent">

                    ${escapeHTML(item.label)}

                </text>
            `;

        }).join("");

        const amountSize =
            Math.min(27, 100 / Math.max(1, Array.from(options.amount).length * 0.65));

        return `

            <svg class="home-chart-svg"
                 data-compact="${Boolean(options.compact)}"
                 viewBox="${options.compact ? "65 40 230 230" : "0 0 360 310"}"
                 role="img"
                 aria-label="${options.mode === "budget"
                     ? "カテゴリー別予算使用状況"
                     : "カテゴリー別支出内訳"}">

                ${total > 0 ? segments : `

                    <circle
                        cx="${cx}"
                        cy="${cy}"
                        r="${radius}"
                        fill="none"
                        stroke="${Theme.color("#E8E1DC")}"
                        stroke-width="${ringWidth}"
                    />

                `}

                <circle
                    cx="${cx}"
                    cy="${cy}"
                    r="${options.mode === "budget" ? 68 : 55}"
                    class="home-chart-inner"
                />

                <text
                    x="${cx}"
                    y="${cy - 26}"
                    class="home-chart-caption"
                    text-anchor="middle"
                    dominant-baseline="central">

                    ${escapeHTML(options.caption)}

                </text>

                <text
                    x="${cx}"
                    y="${cy}"
                    class="home-chart-total"
                    text-anchor="middle"
                    dominant-baseline="central"
                    style="
                        font-size:${amountSize}px;
                        fill:${options.amountColor};
                    ">

                    ${escapeHTML(options.amount)}

                </text>

                <text
                    x="${cx}"
                    y="${cy + 26}"
                    class="home-chart-english"
                    text-anchor="middle"
                    dominant-baseline="central">

                    ${escapeHTML(options.subtitle)}

                </text>

                ${labelMarkup}

            </svg>

            ${hiddenLabels.length > 0 ? `

                <div class="home-chart-small-items" style="display:grid;grid-template-columns: minmax(0,1fr);gap:8px;">

                    ${hiddenLabels.map(item => `

                        <span style="display:grid;grid-template-columns:10px minmax(0,1fr) auto;align-items:center;gap:8px;">

                            <i style="
                                background:${item.color}">
                            </i>

                            <span style="display:block;min-width:0;overflow-wrap:anywhere;">${escapeHTML(item.name)}</span>
                            <span style="white-space:nowrap;">${escapeHTML(item.label)}</span>

                        </span>

                    `).join("")}

                </div>

            ` : ""}

        `;
    }

    // =========================
    // ホーム：予算使用状況
    // =========================

    function renderHomeChart() {

        const key = getMonthKey(monthElement);

        const expenses = getExpenses(key);

        const budget = getBudget(key);

        const totalSpent = [...expenses.values()]
            .reduce((sum, value) => sum + value, 0);

        const remaining = budget.total - totalSpent;

        if (budget.total === 0) {
            homeChart.innerHTML = `<h3 class="budget-donut-title">今月の予算状況</h3>${createDonut([], {mode:"budget", compact:true, caption:"月間予算", amount:yen(0), subtitle:"予算を設定してください"})}<div class="budget-donut-summary"><div class="budget-donut-row"><span>月間予算</span><strong>${yen(0)}</strong></div><div class="budget-donut-row"><span>使用済み</span><strong>${yen(totalSpent)}</strong></div></div>${decoration()}`;
            return;
        }
        const usage = totalSpent / budget.total * 100;

        const allocated = Object.entries(
            budget.categories
        ).filter(([name, value]) =>
            Number.isSafeInteger(value) &&
            value > 0
        );

        const allocatedTotal = allocated.reduce(
            (sum, [name, value]) => sum + value,
            0
        );

        const unallocated = Math.max(
            0,
            budget.total - allocatedTotal
        );

        const allocatedNames = new Set(
            allocated.map(([name]) => name)
        );

        // 予算未設定のカテゴリーの支出

        const unallocatedSpent = [...expenses.entries()]
            .filter(([name]) =>
                !allocatedNames.has(name)
            )
            .reduce(
                (sum, [name, value]) => sum + value,
                0
            );

        const items = allocated.map(([name, limit]) => {

            const spent = expenses.get(name) || 0;

            const rate = spent / limit;

            return {

                name,

                weight: limit,

                budget: limit,

                spent,

                usedRatio: rate,

                color: Master.color(name),

                light: Master.light(name),

                label: percent(rate * 100)
            };
        });

        if (unallocated > 0) {

            items.push({

                name: "未配分予算",

                weight: unallocated,

                budget: unallocated,

                spent: unallocatedSpent,

                usedRatio:
                    unallocatedSpent / unallocated,

                color: Theme.color("#CEC5B5"),

                light: Theme.color("#E8E1DC"),

                label: percent(
                    unallocatedSpent /
                    unallocated * 100
                )
            });
        }

        const overBudgetItems = items.filter(
            item => item.spent > item.budget
        );

        homeChart.innerHTML = `

            <h3 class="budget-donut-title">
                今月の予算状況
            </h3>

            ${createDonut(items, {

                mode: "budget",
                compact: true,

                caption: remaining < 0
                    ? "予算超過"
                    : "残り予算",

                amount: yen(remaining),

                amountColor: remaining < 0
                    ? Theme.color("#9C4F68")
                    : Theme.color("#526B50"),

                subtitle:
                    percent(usage) + " 使用済み"
            })}

            <div class="budget-donut-legend">

                <span>
                    <i class="budget-used-color"></i>
                    使用済み
                </span>

                <span>
                    <i class="budget-unused-color"></i>
                    未使用
                </span>

            </div>

            <div class="budget-donut-summary">

                <div class="budget-donut-row">

                    <span>月間予算</span>

                    <strong>${yen(budget.total)}</strong>

                </div>

                <div class="budget-donut-row">

                    <span>使用済み</span>

                    <strong>${yen(totalSpent)}</strong>

                </div>

                <div class="budget-donut-row">

                    <span>未配分予算</span>

                    <strong>${yen(unallocated)}</strong>

                </div>

                <div class="budget-donut-row
                            budget-donut-total">

                    <span>
                        ${remaining < 0
                            ? "予算超過"
                            : "残り予算"}
                    </span>

                    <strong style="color:${
                        remaining < 0
                            ? Theme.color("#9C4F68")
                            : Theme.color("#526B50")
                    }">

                        ${yen(remaining)}

                    </strong>

                </div>

            </div>

            ${allocatedTotal > budget.total ? `

                <p class="budget-donut-warning">

                    カテゴリー別予算の合計が
                    月間予算を
                    ${yen(allocatedTotal - budget.total)}
                    超えています。

                </p>

            ` : ""}

            ${overBudgetItems.map(item => `

                <p class="budget-donut-warning">

                    ${escapeHTML(item.name)}：
                    ${yen(item.spent - item.budget)}
                    超過

                </p>

            `).join("")}

            ${unallocated === 0 &&
              unallocatedSpent > 0 ? `

                <p class="budget-donut-warning">

                    予算未設定のカテゴリーで
                    ${yen(unallocatedSpent)}
                    使用しています。

                </p>

            ` : ""}

            ${decoration()}

        `;
    }

    // =========================
    // 分析：実際の支出内訳
    // =========================

    function renderAnalysisChart() {

        if (!navButtons[2].classList.contains("active")) {
            return;
        }

        const oldChart = pageArea.querySelector(
            ".donut-area"
        );

        if (!oldChart) return;

        const key = getMonthKey(
            pageArea.querySelector(
                ".analysis-month span"
            ) || monthElement
        );

        const expenses = getExpenses(key);

        const total = [...expenses.values()]
            .reduce((sum, value) => sum + value, 0);

        const items = [...expenses.entries()]
            .map(([name, amount]) => ({

                name,

                weight: amount,

                color: Master.color(name),

                label: percent(amount / total * 100)

            }))
            .sort((a, b) => b.weight - a.weight);

        const analysisChart =
            document.createElement("div");

        analysisChart.className =
            "analysis-custom-donut";

        analysisChart.innerHTML = `

            ${createDonut(items, {

                mode: "expense",
                compact: true,

                caption: "支出合計",

                amount: yen(total),

                amountColor: Theme.color("#69535B"),

                subtitle: "TOTAL"

            })}

            ${decoration()}

        `;

        oldChart.replaceWith(analysisChart);
    }

    // Fit each central label inside the circular opening, including custom fonts.
    function fitBudgetCenter() {
        const svg = homeChart.querySelector(".home-chart-svg");
        if (!svg) return;
        for (const el of svg.querySelectorAll(".home-chart-caption,.home-chart-total,.home-chart-english")) {
            el.removeAttribute("transform");
            const b = el.getBBox();
            if (!b.width || !b.height) continue;
            const x = Number(el.getAttribute("x")), y = Number(el.getAttribute("y"));
            const corners = [[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]];
            let scale = 1;
            while (scale > 0.1 && corners.some(([a,c]) => Math.hypot(x+(a-x)*scale-180,y+(c-y)*scale-155)>64)) scale *= 0.96;
            if (scale < 1) el.setAttribute("transform", `translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`);
        }
    }

    // 安全にグラフを更新

    function safelyRenderHome() {

        try {

            renderHomeChart();
            fitBudgetCenter();
            requestAnimationFrame(fitBudgetCenter);

        } catch (error) {

            console.error(
                "予算グラフの表示エラー",
                error
            );

            homeChart.textContent =
                "予算データを読み込めませんでした。";
        }
    }

    function safelyRenderAnalysis() {

        try {

            renderAnalysisChart();

        } catch (error) {

            console.error(
                "分析グラフの表示エラー",
                error
            );
        }
    }

    // ホームの月切り替え

    const homeObserver = new MutationObserver(
        safelyRenderHome
    );

    homeObserver.observe(monthElement, {

        childList: true,
        characterData: true,
        subtree: true
    });

    homeObserver.observe(
        document.querySelector(".balance-details"),
        {
            childList: true,
            characterData: true,
            subtree: true
        }
    );

    // 分析画面の再描画に対応

    const analysisObserver = new MutationObserver(
        safelyRenderAnalysis
    );

    analysisObserver.observe(pageArea, {

        childList: true,
        subtree: true
    });

    // ホームに戻ったときに再集計

    navButtons[0].addEventListener(
        "click",
        safelyRenderHome
    );

    navButtons[2].addEventListener(
        "click",
        safelyRenderAnalysis
    );

    window.addEventListener(
        "storage",
        safelyRenderHome
    );

    window.addEventListener(
        "focus",
        safelyRenderHome
    );

    document.addEventListener("kakeibo:refresh", () => {
        safelyRenderHome();
        safelyRenderAnalysis();
    });
    let resizeTimer;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            safelyRenderHome();
            const old = pageArea.querySelector(".analysis-custom-donut");
            if (old && navButtons[2].classList.contains("active")) {
                const placeholder = document.createElement("div");
                placeholder.className = "donut-area";
                old.replaceWith(placeholder);
            }
            safelyRenderAnalysis();
        }, 150);
    });
    document.fonts?.ready.then(fitBudgetCenter);
    safelyRenderHome();
    safelyRenderAnalysis();

});
