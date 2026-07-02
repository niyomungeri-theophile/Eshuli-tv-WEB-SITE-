// ================================
// ADMIN LOGIN FUNCTIONALITY
// ================================
import { auth } from './firebase-config.js';
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

const loginForm = document.getElementById('adminLoginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const loadingDiv = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');

// ================================
// LOGIN HANDLER
// ================================
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    if (!email || !password) {
        showError('Please fill in all fields');
        return;
    }
    
    await loginAdmin(email, password);
});

// ================================
// LOGIN ADMIN FUNCTION
// ================================
async function loginAdmin(email, password) {
    loginBtn.disabled = true;
    loadingDiv.style.display = 'block';
    clearMessages();
    
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        showSuccess('Login successful! Redirecting...');
        
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 1000);
    } catch (error) {
        let message = 'Login failed';
        
        if (error.code === 'auth/user-not-found') {
            message = 'Email not found. Please check and try again.';
        } else if (error.code === 'auth/wrong-password') {
            message = 'Incorrect password. Please try again.';
        } else if (error.code === 'auth/invalid-email') {
            message = 'Invalid email format.';
        } else if (error.code === 'auth/user-disabled') {
            message = 'This account has been disabled. Contact support.';
        } else if (error.code === 'auth/too-many-requests') {
            message = 'Too many login attempts. Please try again later.';
        } else {
            message = error.message;
        }
        
        showError(message);
        loginBtn.disabled = false;
        loadingDiv.style.display = 'none';
    }
}

// ================================
// MESSAGE HANDLERS
// ================================
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    successMessage.style.display = 'none';
}

function showSuccess(message) {
    successMessage.textContent = message;
    successMessage.style.display = 'block';
    errorMessage.style.display = 'none';
}

function clearMessages() {
    errorMessage.style.display = 'none';
    successMessage.style.display = 'none';
}

console.log('%c Admin Login Page Loaded ', 'background: #00FF00; color: #1a1a1a; font-size: 12px; padding: 5px;');
