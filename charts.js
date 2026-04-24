// --- HEALTH ANALYTICS CHARTS ---

let stepsChartInstance = null;
let heartChartInstance = null;
let weightChartInstance = null;

function initDashboardCharts() {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    let analytics = {};
    try {
        analytics = JSON.parse(localStorage.getItem('aura-health-analytics') || '{}') || {};
    } catch (e) {
        analytics = {};
    }

    const weekSteps = Array.isArray(analytics.weekSteps) && analytics.weekSteps.length === 7
        ? analytics.weekSteps.map(v => {
            const n = Number(v);
            return Number.isFinite(n) && n >= 0 ? n : null;
        })
        : [null, null, null, null, null, null, null];

    const weekHeart = Array.isArray(analytics.weekHeart) && analytics.weekHeart.length === 7
        ? analytics.weekHeart.map(v => {
            const n = Number(v);
            return Number.isFinite(n) && n > 0 ? n : null;
        })
        : [null, null, null, null, null, null, null];

    const weekWeight = Array.isArray(analytics.weekWeight) && analytics.weekWeight.length === 7
        ? analytics.weekWeight.map(v => {
            const n = Number(v);
            return Number.isFinite(n) && n > 0 ? n : null;
        })
        : [null, null, null, null, null, null, null];

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
    const textColor = isDark ? '#94a3b8' : '#64748b';

    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false }, ticks: { color: textColor, font: { family: 'Inter', size: 11 } } },
            y: { grid: { color: gridColor }, ticks: { color: textColor, font: { family: 'Inter', size: 11 } } }
        }
    };

    // Weekly Steps (Bar Chart)
    const stepsCtx = document.getElementById('chart-steps');
    if (stepsCtx) {
        if (stepsChartInstance) stepsChartInstance.destroy();
        stepsChartInstance = new Chart(stepsCtx, {
            type: 'bar',
            data: {
                labels: days,
                datasets: [{
                    data: weekSteps,
                    backgroundColor: [
                        'rgba(6,182,212,0.6)', 'rgba(6,182,212,0.7)', 'rgba(6,182,212,0.5)',
                        'rgba(6,182,212,0.8)', 'rgba(6,182,212,0.75)', 'rgba(6,182,212,0.9)',
                        'rgba(109,40,217,0.7)'
                    ],
                    borderRadius: 6,
                    borderSkipped: false
                }]
            },
            options: { ...commonOptions, scales: { ...commonOptions.scales, y: { ...commonOptions.scales.y, beginAtZero: true, max: 10000 } } }
        });
    }

    // Heart Rate Trend (Line Chart)
    const heartCtx = document.getElementById('chart-heart');
    if (heartCtx) {
        if (heartChartInstance) heartChartInstance.destroy();
        heartChartInstance = new Chart(heartCtx, {
            type: 'line',
            data: {
                labels: days,
                datasets: [{
                    data: weekHeart,
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239,68,68,0.08)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#ef4444',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }]
            },
            options: commonOptions
        });
    }

    // Weight Progress (Bar Chart)
    const weightCtx = document.getElementById('chart-weight');
    if (weightCtx) {
        if (weightChartInstance) weightChartInstance.destroy();
        weightChartInstance = new Chart(weightCtx, {
            type: 'bar',
            data: {
                labels: days,
                datasets: [{
                    data: weekWeight,
                    backgroundColor: [
                        'rgba(109,40,217,0.5)', 'rgba(109,40,217,0.55)', 'rgba(109,40,217,0.6)',
                        'rgba(109,40,217,0.65)', 'rgba(6,182,212,0.6)', 'rgba(6,182,212,0.65)',
                        'rgba(6,182,212,0.7)'
                    ],
                    borderRadius: 6,
                    borderSkipped: false
                }]
            },
            options: { ...commonOptions, scales: { ...commonOptions.scales, y: { ...commonOptions.scales.y, beginAtZero: false } } }
        });
    }
}
