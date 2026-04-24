// --- ROUTER LOGIC ---

const routes = {
    '/': renderDashboard,
    '/ayurveda': renderAyurveda,
    '/yoga': renderYoga,
    '/quiz': renderQuiz,
    '/community': renderCommunity,
    '/exercise': renderExercise,
    '/profile': renderProfile
};

function renderRoute() {
    let path = window.location.hash.replace('#', '') || '/';
    const app = document.getElementById('app');

    // Update active nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-route') === path) {
            link.classList.add('active');
        }
    });

    if (routes[path]) {
        app.innerHTML = routes[path]();
        if (path === '/quiz') setTimeout(initQuiz, 100);
        if (path === '/') setTimeout(() => { if (typeof initDashboardCharts === 'function') initDashboardCharts(); }, 200);
    } else {
        app.innerHTML = '<div class="text-center mt-5"><h2>Page Not Found</h2><a href="#/" class="btn btn-primary mt-3">Go Home</a></div>';
    }
}

window.addEventListener('hashchange', renderRoute);
window.addEventListener('load', renderRoute);
