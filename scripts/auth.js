// Authentication functionality
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    const googleSignIn = document.getElementById('googleSignIn');
    const googleSignUp = document.getElementById('googleSignUp');

    // Handle login form
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            console.log('Login attempt:', { email, password });
            
            // Simulate login
            if (validateEmail(email) && password.length >= 6) {
                // Store user info (in real app, would authenticate with server)
                localStorage.setItem('currentUser', email);
                
                // Check for redirect URL
                const urlParams = new URLSearchParams(window.location.search);
                const fromUrl = urlParams.get('from_url');
                
                if (fromUrl) {
                    window.location.href = fromUrl;
                } else {
                    window.location.href = 'property.html';
                }
            } else {
                alert('Please enter a valid email and password (minimum 6 characters)');
            }
        });
    }

    // Handle signup form
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const fullname = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            if (!validateEmail(email)) {
                alert('Please enter a valid email');
                return;
            }
            
            if (password.length < 6) {
                alert('Password must be at least 6 characters long');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            
            console.log('Signup attempt:', { fullname, email });
            localStorage.setItem('currentUser', email);
            alert('Account created successfully!');
            window.location.href = 'property.html';
        });
    }

    // Handle forgot password form
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            
            if (!validateEmail(email)) {
                alert('Please enter a valid email');
                return;
            }
            
            console.log('Password reset requested for:', email);
            alert('If this email exists in our system, a reset link has been sent.');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        });
    }

    // Google Sign In
    if (googleSignIn) {
        googleSignIn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Google Sign In clicked');
            alert('Google authentication would be implemented with Google OAuth here');
        });
    }

    // Google Sign Up
    if (googleSignUp) {
        googleSignUp.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Google Sign Up clicked');
            alert('Google authentication would be implemented with Google OAuth here');
        });
    }
});

// Email validation helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Session management
function isUserLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

function getCurrentUser() {
    return localStorage.getItem('currentUser');
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}
