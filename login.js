/**
 * Login Page JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initLoginForm();
});

function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value.trim();
        const pwd = document.getElementById('loginPassword').value.trim();
        
        if (!email || !pwd) {
            alert('Please fill both email and password.');
            return;
        }

        try {
            const formData = new FormData(loginForm);
            const res = await fetch(loginForm.action, {
                method: 'POST',
                body: formData,
                credentials: 'same-origin',
                redirect: 'follow'
            });

            if (res.redirected) {
                window.location.href = res.url;
                return;
            }

            if (res.ok) {
                window.location.href = 'dashboard.html';
                return;
            }

            alert('Login failed.');
        } catch (err) {
            // Fallback for demo/local use
            console.error('Login error:', err);
            window.location.href = 'dashboard.html';
        }
    });
}
