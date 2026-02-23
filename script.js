
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

window.addEventListener('load', function() {
    document.getElementById('loading-overlay').classList.add('hidden');
});

const widthEl = document.getElementById('window-width');
const heightEl = document.getElementById('window-height');
const deviceEl = document.getElementById('device-label');

function updateHUD() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    widthEl.textContent = w;
    heightEl.textContent = h;
    
    if (w < 768) deviceEl.textContent = 'Mobile';
    else if (w < 1024) deviceEl.textContent = 'Tablet';
    else deviceEl.textContent = 'Desktop';
}

window.addEventListener('resize', debounce(updateHUD, 150));
updateHUD();

const progressBar = document.getElementById('progress-bar');
const bossWarning = document.getElementById('boss-warning');
const sections = document.querySelectorAll('section');
let bossShown = false;

function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? scrollTop / docHeight : 0;
    
    progressBar.style.width = (percent * 100) + '%';
    
    sections.forEach(section => {
        const threshold = parseFloat(section.dataset.threshold) || 0;
        if (percent >= threshold) section.classList.add('unlocked');
        else section.classList.remove('unlocked');
    });
    
    if (percent >= 0.7 && !bossShown) {
        bossWarning.classList.add('show');
        bossShown = true;
    } else if (percent < 0.7 && bossShown) {
        bossWarning.classList.remove('show');
        bossShown = false;
    }
}

window.addEventListener('scroll', throttle(handleScroll, 100));
handleScroll();

