// --- CORE APP LOGIC ---

// --- Theme Management ---
function initTheme() {
    const savedTheme = localStorage.getItem('aura-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('aura-theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.getElementById('theme-icon');
    if (icon) {
        icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
}

// --- Profile & Data Management ---
const defaultProfile = {
    name: 'Aura User',
    age: '',
    blood: '',
    gender: '',
    height: '',
    weight: '',
    conditions: [],
    otherConditions: '',
    dosha: '',
    lastVisit: '',
    doctorNo: '',
    bloodTest: '',
    fullCheckup: ''
};

const activeDoshas = new Set(['Vata', 'Pitta', 'Kapha']);

function sanitizeProfile(profileObj = {}) {
    const profile = { ...defaultProfile, ...profileObj };
    profile.dosha = activeDoshas.has(profile.dosha) ? profile.dosha : '';
    return profile;
}

function loadProfile() {
    const p = localStorage.getItem('aura-profile');
    return sanitizeProfile(p ? JSON.parse(p) : {});
}

function saveProfileData(profileObj) {
    const currentProfile = loadProfile();
    localStorage.setItem('aura-profile', JSON.stringify(sanitizeProfile({ ...currentProfile, ...profileObj })));
}

function saveProfile(event) {
    event.preventDefault();
    const p = {
        name: document.getElementById('input-name').value,
        age: document.getElementById('input-age').value,
        blood: document.getElementById('input-blood').value,
        height: document.getElementById('input-height').value,
        weight: document.getElementById('input-weight').value,
        conditions: document.getElementById('input-conditions').value,
        dosha: loadProfile().dosha // preserve dosha
    };
    saveProfileData(p);
    closeProfile();
    showToast('Medical Profile Saved Successfully', 'success');
    if (window.location.hash === '#/') renderRoute(); // refresh dashboard
}

function loadProfileToDOM() {
    const p = loadProfile();
    document.getElementById('input-name').value = p.name;
    document.getElementById('input-age').value = p.age;
    document.getElementById('input-blood').value = p.blood;
    document.getElementById('input-height').value = p.height;
    document.getElementById('input-weight').value = p.weight;
    document.getElementById('input-conditions').value = p.conditions;
}

function openProfile() {
    window.location.hash = '#/profile';
}

function closeProfile() {
    document.getElementById('profile-modal').classList.remove('active');
}

// Save from the full Profile page
function saveFullProfile(event) {
    event.preventDefault();
    const checkedConditions = Array.from(document.querySelectorAll('.condition-check:checked')).map(c => c.value);
    const p = {
        name: document.getElementById('prof-name').value || 'Aura User',
        age: document.getElementById('prof-age').value || 30,
        blood: document.getElementById('prof-blood').value,
        gender: document.getElementById('prof-gender').value,
        height: document.getElementById('prof-height').value || 170,
        weight: document.getElementById('prof-weight').value || 65,
        conditions: checkedConditions,
        otherConditions: document.getElementById('prof-otherconditions').value,
        dosha: loadProfile().dosha,
        photo: loadProfile().photo,
        lastVisit: document.getElementById('prof-lastvisit').value,
        doctorNo: document.getElementById('prof-doctorno').value,
        bloodTest: document.getElementById('prof-bloodtest').value,
        fullCheckup: document.getElementById('prof-checkup').value
    };
    saveProfileData(p);
    showToast('Medical Profile Saved Successfully!', 'success');
}

// Handle Photo Upload
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const base64Photo = e.target.result;
            const preview = document.getElementById('prof-photo-preview');
            if (preview) preview.src = base64Photo;

            // Save instantly to prevent loss
            const p = loadProfile();
            p.photo = base64Photo;
            saveProfileData(p);
            showToast('Photo uploaded successfully!', 'success');
        };
        reader.readAsDataURL(file);
    }
}

// --- UI Utilities ---
function showToast(msg, type = 'info') {
    const toast = document.getElementById('notification-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.className = `notification-toast show ${type}`;
    setTimeout(() => {
        toast.className = 'notification-toast';
    }, 3000);
}

function toggleMobileNav() {
    const links = document.querySelector('.nav-links');
    if (links) {
        links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
        links.style.flexDirection = 'column';
        links.style.position = 'absolute';
        links.style.top = '60px';
        links.style.left = '0';
        links.style.width = '100%';
        links.style.background = 'var(--glass-bg)';
        links.style.backdropFilter = 'blur(10px)';
        links.style.padding = '20px';
    }
}

// --- Init Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    setTimeout(() => {
        const splash = document.getElementById('splash-loader');
        if (splash) {
            splash.style.opacity = '0';
            setTimeout(() => splash.remove(), 500);
        }
    }, 1500);
});
