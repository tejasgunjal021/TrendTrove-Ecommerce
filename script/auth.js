// API base URL
const API_URL = 'http://localhost:3000/api';

// Store token in localStorage
function saveToken(token) {
    localStorage.setItem('authToken', token);
}

// Get token from localStorage
function getToken() {
    return localStorage.getItem('authToken');
}

// Remove token from localStorage
function removeToken() {
    localStorage.removeItem('authToken');
}

// Check if user is logged in
function isLoggedIn() {
    return !!getToken();
}

// Redirect to home page
function redirectToHome() {
    window.location.href = 'index.html';
}

// Handle signup form submission
async function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    
    // Validate passwords match
    if (password !== confirmPassword) {
        document.getElementById('signup-confirm-password-error').textContent = 'Passwords do not match';
        return;
    }
    
    const signupBtn = document.getElementById('signup-btn');
    signupBtn.disabled = true;
    signupBtn.textContent = 'Signing up...';
    
    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password }),
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Show success message
            const successMessage = document.getElementById('signup-success');
            successMessage.style.display = 'block';
            successMessage.textContent = 'Signup successful! Redirecting to login...';
            
            // Clear form
            document.getElementById('signup-form').reset();
            
            // Switch to login tab after 2 seconds
            setTimeout(() => {
                document.querySelector('.tab-link[data-tab="login"]').click();
                successMessage.style.display = 'none';
            }, 2000);
        } else {
            // Show error message
            if (data.message === 'User already exists') {
                document.getElementById('signup-email-error').textContent = 'Email already registered';
            } else {
                alert(data.message || 'Signup failed');
            }
        }
    } catch (error) {
        console.error('Signup error:', error);
        alert('Network error. Please try again.');
    } finally {
        signupBtn.disabled = false;
        signupBtn.textContent = 'Sign Up';
    }
}

// Handle login form submission
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    const loginBtn = document.getElementById('login-btn');
    loginBtn.disabled = true;
    loginBtn.textContent = 'Logging in...';
    
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Save token and user info
            saveToken(data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            // Show success message
            const successMessage = document.getElementById('login-success');
            successMessage.style.display = 'block';
            successMessage.textContent = 'Login successful! Redirecting...';
            
            // Redirect to home page after 1.5 seconds
            setTimeout(() => {
                redirectToHome();
            }, 1500);
        } else {
            // Show error message
            if (data.message === 'Invalid credentials') {
                document.getElementById('login-email-error').textContent = 'Invalid email or password';
                document.getElementById('login-password-error').textContent = 'Invalid email or password';
            } else {
                alert(data.message || 'Login failed');
            }
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Network error. Please try again.');
    } finally {
        loginBtn.disabled = false;
        loginBtn.textContent = 'Login';
    }
}

// Check if user is already logged in
function checkAuthStatus() {
    const token = getToken();
    if (token && window.location.pathname.includes('login-sginup.html')) {
        // If already logged in and on login page, redirect to home
        redirectToHome();
    }
}

// Initialize authentication
document.addEventListener('DOMContentLoaded', function() {
    // Check auth status on page load
    checkAuthStatus();
    
    // Attach event listeners to forms
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
});

// Logout function
function logout() {
    removeToken();
    localStorage.removeItem('user');
    redirectToHome();
}

// Get current user info
function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}
