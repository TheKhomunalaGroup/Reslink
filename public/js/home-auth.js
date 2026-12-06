import { db } from './shared/api.js';

const authLinks = document.querySelector('.navbar .auth');
const profile = document.querySelector('.navbar .profile');
const username = profile.querySelector('.username');

db.auth.onAuthStateChange((_event, session) => {
    const user = session?.user;
    const fullName = user?.user_metadata?.full_name;

    username.textContent = fullName || user?.email || '';
    authLinks.hidden = Boolean(user);
    profile.hidden = !user;
});