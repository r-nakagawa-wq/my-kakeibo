// Shared scale controls for detail and analysis monthly charts.
window.KakeiboChartScale = (() => {
    function scaleFor(rows, mode) {
        const highest = rows.reduce((max, row) => Math.max(max,
            mode === "expense" ? 0 : row.income,
            mode === "income" ? 0 : row.expense), 1000);
        const rough = highest / 4;
        const power = 10 ** Math.floor(Math.log10(rough));
        const step = [1, 2, 2.5, 5, 10].map(n => n * power).find(n => n >= rough);
        return {step, max: step * 4};
    }
    function mount(card, scope) {
        if (!card || card.dataset.scaleMounted) return;
        const scroll = card.querySelector('.monthly-chart-scroll');
        const axis = card.querySelector('.monthly-chart-axis');
        const columns = [...card.querySelectorAll('.monthly-chart-column')];
        if (!scroll || !axis || !columns.length) return;
        card.dataset.scaleMounted = 'true';
        const rows = columns.map(el => ({el, income: Number(el.dataset.income), expense: Number(el.dataset.expense)}));
        const key = 'my-kakeibo-chart-display-' + scope;
        let saved = {};
        try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) {}
        let mode = ['both','income','expense'].includes(saved.mode) ? saved.mode : 'both';
        let kind = saved.kind === 'fixed' ? 'fixed' : 'auto';
        const controls = document.createElement('div');
        controls.className = 'kb-scale-controls';
        controls.innerHTML = `<div role="group" aria-label="表示対象"><button type="button" data-mode="both">両方</button><button type="button" data-mode="income">収入のみ</button><button type="button" data-mode="expense">支出のみ</button></div><div role="group" aria-label="縦軸の設定"><button type="button" data-kind="auto">自動調整</button><button type="button" data-kind="fixed">全期間固定</button></div><small class="kb-scale-status"></small>`;
        card.querySelector('.monthly-chart-legend').before(controls);
        const status = controls.querySelector('.kb-scale-status');
        const fmt = n => n === 0 ? '0' : (n/10000).toLocaleString('ja-JP',{maximumFractionDigits:4})+'万';
        function update() {
            if (!card.isConnected) return;
            card.dataset.chartMode = mode;
            controls.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode ? b.dataset.mode === mode : b.dataset.kind === kind)));
            const bounds = scroll.getBoundingClientRect();
            const visible = rows.filter(({el}) => {const r = el.getBoundingClientRect(); return r.right > bounds.left + 1 && r.left < bounds.right - 1;});
            const scale = scaleFor(kind === 'fixed' || !visible.length ? rows : visible, mode);
            axis.querySelectorAll('span').forEach((el,i) => el.textContent = fmt(scale.max - i*scale.step));
            rows.forEach(({el,income,expense}) => {
                el.querySelector('.monthly-bar.monthly-income-color').style.height = Math.min(100,income/scale.max*100)+'%';
                el.querySelector('.monthly-bar.monthly-expense-color').style.height = Math.min(100,expense/scale.max*100)+'%';
            });
            status.textContent = (kind === 'auto' ? '表示範囲の目盛り：' : '全期間の目盛り：') + '0〜' + fmt(scale.max);
        }
        controls.addEventListener('click', e => {
            const b = e.target.closest('button'); if (!b) return;
            if (b.dataset.mode) mode = b.dataset.mode;
            if (b.dataset.kind) kind = b.dataset.kind;
            try { localStorage.setItem(key, JSON.stringify({mode,kind})); } catch (_) {}
            update();
        });
        let timer;
        scroll.addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(update, 160); }, {passive:true});
        if (typeof ResizeObserver !== 'undefined') {
            const observer = new ResizeObserver(() => { if (!card.isConnected) observer.disconnect(); else {clearTimeout(timer);timer=setTimeout(update,160);} });
            observer.observe(scroll);
        }
        requestAnimationFrame(() => requestAnimationFrame(update));
    }
    return {mount, scaleFor};
})();

