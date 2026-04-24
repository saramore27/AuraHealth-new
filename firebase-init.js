// Firebase Auth setup (Compat SDK)
// Add your Firebase web config in window.AURA_FIREBASE_CONFIG before this script,
// or replace the placeholder values below.
const firebaseConfig = window.AURA_FIREBASE_CONFIG || {
    apiKey: 'REPLACE_WITH_API_KEY',
    authDomain: 'REPLACE_WITH_AUTH_DOMAIN',
    projectId: 'REPLACE_WITH_PROJECT_ID',
    appId: 'REPLACE_WITH_APP_ID'
};

let auraAuth = null;

function isFirebaseConfigReady(config) {
    return Boolean(
        config &&
        config.apiKey &&
        config.authDomain &&
        config.projectId &&
        config.appId &&
        !String(config.apiKey).startsWith('REPLACE_WITH_')
    );
}

function initFirebaseAuth() {
    if (typeof firebase === 'undefined') {
        console.error('Firebase SDK is not loaded.');
        return null;
    }

    if (!isFirebaseConfigReady(firebaseConfig)) {
        console.warn('Firebase config is missing. Set window.AURA_FIREBASE_CONFIG in index.html.');
        return null;
    }

    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }

    auraAuth = firebase.auth();
    auraAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch((error) => {
        console.error('Failed to set auth persistence:', error);
    });
    return auraAuth;
}

function googleSignIn() {
    const auth = auraAuth || initFirebaseAuth();
    if (!auth) {
        if (typeof showToast === 'function') showToast('Firebase is not configured yet.', 'error');
        return;
    }

    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    auth.signInWithPopup(provider)
        .then((result) => {
            const user = result.user;
            if (typeof showToast === 'function') {
                showToast(`Signed in as ${user.displayName || user.email}`, 'success');
            }
        })
        .catch((error) => {
            console.error('Google sign-in failed:', error);
            if (typeof showToast === 'function') showToast('Google sign-in failed.', 'error');
        });
}

function handleSignOut() {
    const auth = auraAuth || initFirebaseAuth();
    if (!auth) {
        if (typeof showToast === 'function') showToast('Firebase is not configured yet.', 'error');
        return;
    }

    auth.signOut()
        .then(() => {
            if (typeof showToast === 'function') showToast('Signed out successfully.', 'success');
        })
        .catch((error) => {
            console.error('Sign-out failed:', error);
            if (typeof showToast === 'function') showToast('Sign-out failed.', 'error');
        });
}

function handleAuthStateChange(user) {
    const authBtn = document.getElementById('auth-action-button');
    const authText = document.getElementById('auth-action-text');
    if (!authBtn || !authText) return;

    if (user) {
        authText.textContent = 'Sign Out';
        authBtn.onclick = handleSignOut;
    } else {
        authText.textContent = 'Sign In with Google';
        authBtn.onclick = googleSignIn;
    }
}

const initializedAuth = initFirebaseAuth();
if (initializedAuth) {
    initializedAuth.onAuthStateChanged(handleAuthStateChange);
}

// Expose handlers for inline onclick usage.
window.googleSignIn = googleSignIn;
window.handleGoogleSignIn = googleSignIn;
window.handleSignOut = handleSignOut;
