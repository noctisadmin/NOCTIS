
const form = document.getElementById('loginForm');
const error = document.querySelector('.main');
const loginInput = document.querySelector('.login');
const passwordInput = document.querySelector('.password');
const eyeBtn = document.querySelector('.eye');
const submitBtn = form.querySelector('button[type="submit"]');

let timer = null;

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const login = loginInput.value.trim();
    const password = passwordInput.value.trim();

    error.style.display = 'none';
    clearTimeout(timer);

    if (!login || !password) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Вход...';

    timer = setTimeout(async () => {
        try {
            const response = await fetch('/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    login: login,
                    password: password
                })
            });

            if (!response.ok) {
                throw new Error('Server error');
            }

            const result = await response.json();

            if (result.success) {
                error.style.display = 'block';
            }

        } catch (err) {
            console.error('Login error:', err);
            error.style.display = 'block';
        }

        submitBtn.disabled = false;
        submitBtn.textContent = 'Войти';

    }, 2000);
});

[loginInput, passwordInput].forEach(input => {
    input.addEventListener('input', () => {
        error.style.display = 'none';
    });
});
