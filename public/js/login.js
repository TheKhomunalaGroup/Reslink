import { db } from '../shared/api.js';

const loginForm = document.querySelector('.login-form');
const loginBtn = loginForm.querySelector('button[type="submit"]');
const loginStatus = document.getElementById('login-status');

loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const fields = new FormData(loginForm);
    const email = String(fields.get('email') ?? '').trim();
    const password = String(fields.get('password') ?? '');

    if (!email || !password) {
        loginStatus.textContent = 'Enter your email address and password.';
        return;
    }

    loginBtn.disabled = true;
    loginStatus.textContent = 'Signing in…';

    try {
        const { error } = await db.auth.signInWithPassword({ email, password });

        if (error) {
            throw error;
        }

        window.location.replace('./index.html');
    } catch (error) {
        loginStatus.textContent = error.message || 'Unable to sign in. Please try again.';
        loginBtn.disabled = false;
    }
});