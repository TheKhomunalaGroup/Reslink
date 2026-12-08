import { db } from './shared/api.js';

const authLinks = document.querySelector('.navbar .auth');
const profile = document.querySelector('.navbar .profile');
const username = profile?.querySelector('.username');

if (!authLinks || !profile || !username) {
    console.error('Reslink header is missing .auth, .profile, or .username.');
} else {
    db.auth.onAuthStateChange((_event, session) => {
        const user = session?.user;

        username.textContent =
            user?.user_metadata?.full_name || user?.email || '';

        authLinks.hidden = Boolean(user);
        profile.hidden = !user;
    });
}