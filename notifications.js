
document.addEventListener("DOMContentLoaded", () => {

    const transactionKey = "my-kakeibo-transactions";
    const budgetKey = "my-kakeibo-budgets";

    const notificationButton =
        document.querySelector(".notification");

    const monthElement =
        document.querySelector(".month-selector span");

    const navButtons =
        document.querySelectorAll(".bottom-nav button");

    const categories = () => Master.names("支出");

    const yen = amount =>
        "¥" + Math.abs(amount).toLocaleString("ja-JP");

    // 保存データの読み込み

    function read(key, fallback) {

        const saved = localStorage.getItem(key);

        return saved === null
            ? fallback
            : JSON.parse(saved);
    }

    // ホーム画面で選択されている年月

    function getSelectedMonth() {

        const match = monthElement.textContent.match(
            /(\d{4})年\s*(\d{1,2})月/
        );

        const now = new Date();

        const year = match
            ? Number(match[1])
            : now.getFullYear();

        const month = match
            ? Number(match[2])
            : now.getMonth() + 1;

        return {
            year,
            month,
            key: year + "-" +
                String(month).padStart(2, "0")
        };
    }

    // 選択月の支出・予算を集計

    function getNotificationData() {

        const selected = getSelectedMonth();

        const transactions = read(transactionKey, []);

        const budgets = read(budgetKey, {});

        const savedBudget = budgets[selected.key];

        const budget = {
            total:
                Number.isSafeInteger(savedBudget?.total) &&
                savedBudget.total > 0
                    ? savedBudget.total
                    : 100000,

            categories: savedBudget?.categories || {}
        };

        const expenses = transactions.filter(item =>

            item &&
            item.type === "支出" &&
            typeof item.date === "string" &&
            item.date.slice(0, 7) === selected.key &&
            Number.isSafeInteger(item.amount) &&
            item.amount > 0
        );

        const total = expenses.reduce(
            (sum, item) => sum + item.amount, 0
        );

        const rate = total / budget.total * 100;

        const remaining = budget.total - total;

        const categoryAlerts = categories().map(name => {

            const limit = budget.categories[name] || 0;

            const spent = expenses
                .filter(item => item.category === name)
                .reduce(
                    (sum, item) => sum + item.amount, 0
                );

            return {
                name,
                limit,
                spent,
                rate: limit > 0
                    ? spent / limit * 100
                    : 0
            };

        }).filter(item =>

            item.limit > 0 &&
            item.rate >= 80

        ).sort((a, b) => b.rate - a.rate);

        return {
            selected,
            budget,
            total,
            rate,
            remaining,
            categoryAlerts,

            hasAlert:
                rate >= 80 ||
                categoryAlerts.length > 0
        };
    }

    // ベルマークの通知ドット

    const notificationDot =
        document.createElement("span");

    notificationDot.className = "notification-dot";

    notificationDot.hidden = true;

    notificationDot.setAttribute(
        "aria-hidden", "true"
    );

    notificationButton.appendChild(notificationDot);

    function updateNotificationBadge() {

        try {

            const data = getNotificationData();

            notificationDot.hidden = !data.hasAlert;

            notificationButton.setAttribute(
                "aria-label",
                data.hasAlert
                    ? "通知：予算のお知らせがあります"
                    : "通知"
            );

        } catch (error) {

            console.error(
                "通知データの読み込みエラー",
                error
            );

            notificationDot.hidden = true;

            notificationButton.setAttribute(
                "aria-label",
                "通知"
            );
        }
    }

    // 予算の状態を判定

    function getStatus(rate) {

        if (rate >= 100) {
            return "danger";
        }

        if (rate >= 80) {
            return "warning";
        }

        return "normal";
    }

    // 月間予算のお知らせ

    function renderMonthlyBudget(data) {

        const status = getStatus(data.rate);

        const percent = Math.floor(data.rate);

        let message;

        if (data.remaining < 0) {

            message = "月間予算を超えています。";

        } else if (data.remaining === 0) {

            message = "月間予算の上限に達しました。";

        } else if (data.rate >= 80) {

            message =
                "予算の" + percent +
                "%を使用しています。";

        } else {

            message =
                "予算の" + percent +
                "%を使用しています。";
        }

        return `

            <section class="notice-card ${status}">

                <div class="notice-heading">

                    <div class="notice-icon">

                        <svg>
                            <use href="#icon-wallet"/>
                        </svg>

                    </div>

                    <div class="notice-info">

                        <h3>${data.selected.month}月の予算状況</h3>

                        <p>${message}</p>

                    </div>

                </div>

                <div class="notice-progress">

                    <div class="notice-progress-fill"
                         style="width:${
                             Math.min(data.rate, 100)
                         }%">
                    </div>

                </div>

                <div class="notice-budget-row">

                    <span>月間予算</span>

                    <strong>
                        ${yen(data.budget.total)}
                    </strong>

                </div>

                <div class="notice-budget-row">

                    <span>現在の支出</span>

                    <strong>
                        ${yen(data.total)}
                    </strong>

                </div>

                <div class="notice-budget-row
                            notice-budget-total">

                    <span>
                        ${data.remaining < 0
                            ? "予算超過"
                            : "残り予算"}
                    </span>

                    <strong>
                        ${yen(data.remaining)}
                    </strong>

                </div>

            </section>
        `;
    }

    // カテゴリー別のお知らせ

    function renderCategoryAlerts(data) {

        if (!data.categoryAlerts.length) {

            return `

                <section class="notice-card normal">

                    <div class="notice-heading">

                        <div class="notice-icon">

                            <svg>
                                <use href="#icon-chart"/>
                            </svg>

                        </div>

                        <div class="notice-info">

                            <h3>
                                カテゴリー別のお知らせ
                            </h3>

                            <p>
                                現在、予算の80%以上を使用している
                                カテゴリーはありません。
                            </p>

                        </div>

                    </div>

                </section>
            `;
        }

        return data.categoryAlerts.map(item => {

            const status = getStatus(item.rate);

            const remaining = item.limit - item.spent;

            const message = remaining < 0
                ? "予算を超えています"
                : remaining === 0
                    ? "予算の上限に達しました"
                    : "予算の80%以上を使用しています";

            return `

                <section class="notice-card ${status}">

                    <div class="notice-heading">

                        <div class="notice-icon">

                            <svg>
                                <circle cx="12" cy="12" r="9"/>
                                <path d="M12 7v6"/>
                                <path d="M12 17h.01"/>
                            </svg>

                        </div>

                        <div class="notice-info">

                            <h3>${Master.escape(item.name)}のお知らせ</h3>

                            <p>${message}</p>

                        </div>

                    </div>

                    <div class="notice-progress">

                        <div class="notice-progress-fill"
                             style="width:${
                                 Math.min(item.rate, 100)
                             }%">
                        </div>

                    </div>

                    <div class="notice-budget-row">

                        <span>設定予算</span>

                        <strong>${yen(item.limit)}</strong>

                    </div>

                    <div class="notice-budget-row">

                        <span>現在の支出</span>

                        <strong>${yen(item.spent)}</strong>

                    </div>

                    <div class="notice-budget-row
                                notice-budget-total">

                        <span>
                            ${remaining < 0
                                ? "予算超過"
                                : "残り予算"}
                        </span>

                        <strong>
                            ${yen(remaining)}
                        </strong>

                    </div>

                </section>

            `;

        }).join("");
    }

    // お知らせ画面を開く

    function openNotifications() {

        let data;

        try {

            data = getNotificationData();

        } catch (error) {

            KakeiboMessage.notify("通知データを読み込めませんでした。");

            return;
        }

        const dialog = document.createElement("dialog");

        dialog.className =
            "transaction-dialog notification-dialog";

        dialog.setAttribute(
            "aria-labelledby", "notification-title"
        );

        dialog.innerHTML = `

            <div class="form-heading">

                <h2 id="notification-title">
                    お知らせ
                </h2>

                <button type="button"
                        class="close-form"
                        aria-label="閉じる">

                    ×

                </button>

            </div>

            <p class="form-subtitle">
                A little reminder for you
            </p>

            <p class="notice-month">

                ${data.selected.year}年
                ${data.selected.month}月

            </p>

            ${renderMonthlyBudget(data)}

            <h3 class="notice-section-title">
                カテゴリー別のお知らせ
            </h3>

            ${renderCategoryAlerts(data)}

            <section class="notice-card normal">

                <div class="notice-heading">

                    <div class="notice-icon">

                        <svg>
                            <rect x="3" y="5"
                                  width="18" height="16"
                                  rx="3"/>
                            <path d="M7 3v4M17 3v4M3 10h18"/>
                        </svg>

                    </div>

                    <div class="notice-info">

                        <h3>
                            ${data.selected.month}月の家計簿
                        </h3>

                        <p>
                            無理なく、自分のペースで
                            記録していきましょう 𝜗𝜚 𓂃 𓈒𓏸
                        </p>

                    </div>

                </div>

            </section>

            <button type="button"
                    id="notice-budget-link"
                    class="save-transaction">

                予算を確認する

            </button>

            <p class="notice-footer">
                暮らしを、丁寧に。
            </p>

        `;

        document.body.appendChild(dialog);

        dialog.querySelector(".close-form")
            .addEventListener("click", () => {

                dialog.close();
            });

        dialog.querySelector("#notice-budget-link")
            .addEventListener("click", () => {

                dialog.close();

                navButtons[3].click();
            });

        dialog.addEventListener("close", () => {

            dialog.remove();
        });

        dialog.showModal();

        updateNotificationBadge();
    }

    // ベルマークを押したとき

    notificationButton.addEventListener(
        "click",
        openNotifications
    );

    // ホームの表示月が変わったとき

    document.addEventListener("kakeibo:refresh", updateNotificationBadge);
    const monthObserver = new MutationObserver(
        updateNotificationBadge
    );

    monthObserver.observe(monthElement, {
        childList: true,
        characterData: true,
        subtree: true
    });

    // 各画面への移動時に更新

    navButtons.forEach(button => {

        button.addEventListener(
            "click",
            updateNotificationBadge
        );
    });

    // 別タブでデータが変更されたとき

    window.addEventListener(
        "storage",
        updateNotificationBadge
    );

    // 画面に戻ってきたとき

    window.addEventListener(
        "focus",
        updateNotificationBadge
    );

    // 初期表示

    updateNotificationBadge();

});
