// Authentication functions
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Xush kelibsiz! Tizimga muvaffaqiyatli kirdingiz.', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            showNotification('Parollar mos kelmadi!', 'danger');
            return;
        }

        if (password.length < 8) {
            showNotification('Parol kamida 8 belgidan iborat bo\'lishi kerak!', 'danger');
            return;
        }

        showNotification('Ro\'yxatdan o\'tish muvaffaqiyatli! Xush kelibsiz!', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}
