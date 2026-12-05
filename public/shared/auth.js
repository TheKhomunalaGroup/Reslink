import { SUPABASE_ANON_KEY } from './config.js';
import {db} from './shared/api.js';

const registerForm = document.querySelector('.register-form');

const fullname = document.getElementById('full-name').value.trim();
const email = document.getElementById('email').value.trim();
const IdNumber = document.getElementById('id-no').value.trim();
const studentNo = document.getElementById('student-no').value.trim();
const phoneNo = document.getElementById('phone-no').value.trim();
const university = document.getElementById('university').value;
const password = document.getElementById('password').value;
const confirmPassword = document.getElementById('confirm-password').value;
const registerBtn = document.querySelector('.register-btn');

async function registerStudent() {

    if(password!== confirmPassword){
        throw new Error('Passwords do not match')
    }

    const {data, error: profileError} = await db.auth.signUp({
        email: email,
        password: password,
        options: {

        data: {
            full_name: fullname,
            phone: phoneNo
        }
    }
    })

    if(profileError){
        alert(error.message)
        return;
    }
    
}

async function saveStudent() {

    const {data, error} = await db
    .from('students')
    .insert({
        student_number: studentNo,
        profiles: {
            full_name : fullname,
            email: email,
            phone: phoneNo
        }
    })

    if(error){
        alert(error.message)
        return;
    }

    
}


registerBtn.addEventListener('submit', async (event)=> {
    event.preventDefault();

    try{
        const {session} = await registerStudent();

        if(session) {
            console.log('Account created')
        }
    } 
    catch (error){
        alert(error.message);
    }

    try{
        const {session} = await saveStudent();

        if (session){
            console.log('student saved');
        }
        else{
            console.log('Could not save student')
        }
    }
    catch(error){
        console.log(error.message)
    }
});