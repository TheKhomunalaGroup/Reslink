import { db } from '../shared/api.js';

const homeUrl = new URL('./index.html', window.location.href).href;

const registerForm = document.querySelector('.register-form');
const registerBtn = registerForm.querySelector('.register-btn');
const universitySelect = document.getElementById('university');
const universityStatus = document.getElementById('university-status');
const registerStatus = document.getElementById('register-status');

async function loadUniversities() {
    try {
        const { data: universities, error } = await db
            .from('universities')
            .select('id, name')
            .order('name', { ascending: true });

        if (error) {
            throw error;
        }

        if (universities.length === 0) {
            universitySelect.replaceChildren(new Option('No universities available', ''));
            universityStatus.textContent = 'No universities are available for registration.';
            return;
        }

        universitySelect.replaceChildren(new Option('Choose your university', ''));

        for (const university of universities) {
            universitySelect.add(new Option(university.name, university.id));
        }

        universitySelect.disabled = false;
        registerBtn.disabled = false;
    } catch (error) {
        console.error('Could not load universities:', error);
        universitySelect.replaceChildren(new Option('Universities unavailable', ''));
        universityStatus.textContent = 'Could not load universities. Refresh the page to try again.';
    }
}

registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    registerStatus.textContent = '';

    const fields = new FormData(registerForm);
    const fullName = fields.get('full_name').trim();
    const email = fields.get('email').trim();
    const idNumber = fields.get('id_no').trim();
    const studentNumber = fields.get('student_number').trim();
    const phone = fields.get('phone').trim();
    const universityId = fields.get('university_id');
    const password = fields.get('password');
    const confirmPassword = fields.get('confirm_password');

    if (!fullName || !idNumber || !studentNumber || !phone || !universityId) {
        registerStatus.textContent = 'Complete all fields and choose your university.';
        return;
    }

    if (password !== confirmPassword) {
        registerStatus.textContent = 'Passwords do not match.';
        return;
    }

    registerBtn.disabled = true;
    registerStatus.textContent = 'Creating your account…';

    try {
        const { data, error } = await db.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: homeUrl,
                data: {
                    full_name: fullName,
                    id_no: idNumber,
                    student_number: studentNumber,
                    phone: phone,
                    university_id: universityId
                }
            }
        });

        if (error) {
            throw error;
        }

        registerForm.reset();
        if (data.session) {
            window.location.assign(homeUrl);
        return;
}
        registerStatus.textContent = data.session
            ? 'Account created. You are signed in.'
            : 'Check your inbox for a confirmation link if registration is available for this email.';
    } catch (error) {
        registerStatus.textContent = error.message || 'Registration failed. Please try again.';
    } finally {
        registerBtn.disabled = false;
    }
});

loadUniversities();