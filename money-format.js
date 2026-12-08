
/* =========================
   金額入力の共通フォーマット
========================= */

window.parseMoney = function (value) {

    const text = String(value ?? "")
        .normalize("NFKC")
        .trim();

    return /^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(text)
        ? Number(text.replace(/,/g, ""))
        : NaN;
};

document.addEventListener("DOMContentLoaded", () => {

    const selector = [
        "#monthly-budget",
        ".category-budget-input input",
        "#transaction-amount",
        "input[name=amount]",
        "input[name=target]",
        "input[name=initial]",
        "#search-min",
        "#search-max"
    ].join(",");

    function formatMoneyInput(input) {

        const raw = input.value.normalize("NFKC").trim();
        if (!/^[0-9,]*$/.test(raw)) return;
        const digits = raw.replace(/,/g, "");
        if (digits.length > 9) return;
        input.value = digits === "" ? "" : Number(digits).toLocaleString("ja-JP");
    }

    function setupMoneyInput(input) {

        if (input.dataset.moneyFormatted === "true") {
            return;
        }

        const originalValue = input.value;
        const minimum = Number(input.min || 0);
        const maximum = Number(input.max || 999999999);

        input.dataset.moneyFormatted = "true";

        input.type = "text";
        input.inputMode = "numeric";
        input.autocomplete = "off";
        input.spellcheck = false;
        input.classList.add("money-input");

        input.value = originalValue;

        function validate() {

            const value = window.parseMoney(input.value);

            if (input.value === "") {

                input.setCustomValidity("");

            } else if (
                !Number.isSafeInteger(value) ||
                value < minimum ||
                value > maximum
            ) {

                input.setCustomValidity(
                    "正しい金額を入力してください。"
                );

            } else {

                input.setCustomValidity("");
            }
        }

        formatMoneyInput(input);
        validate();

        input.addEventListener("input", () => {

            const position = input.selectionStart;

            const digitsAfter = input.value
                .slice(position)
                .replace(/[^0-9]/g, "").length;

            formatMoneyInput(input);

            let cursor = input.value.length;
            let count = 0;

            while (cursor > 0 && count < digitsAfter) {

                cursor--;

                if (/\d/.test(input.value[cursor])) {
                    count++;
                }
            }

            input.setSelectionRange(cursor, cursor);

            validate();
        });

        input.addEventListener("blur", () => {

            formatMoneyInput(input);
            validate();
        });
    }

    function setupAllInputs() {

        document.querySelectorAll(selector)
            .forEach(setupMoneyInput);
    }

    // 最初の画面に適用
    setupAllInputs();

    // 画面切り替えや入力フォームの生成にも対応
    const observer = new MutationObserver(() => {

        setupAllInputs();

    });

    observer.observe(document.body, {

        childList: true,
        subtree: true
    });

});
