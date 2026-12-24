const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');
const redirect = new URLSearchParams(window.location.search).get('redirect');

if (redirect) {
    document.querySelector('.auth-switch a').href =
        `register.html?redirect=${encodeURIComponent(redirect)}`;
}

function showMessage(message, isSuccess) {
    loginMessage.textContent = message;
    loginMessage.classList.toggle('success', Boolean(isSuccess));
}

loginForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const submitButton = loginForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    showMessage('Logging in...', true);

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: document.getElementById('login-email').value,
                password: document.getElementById('login-password').value
            })
        });
        const data = await response.json();

        if (!response.ok) {
            showMessage(data.message || 'Unable to log in.', false);
            return;
        }

        Auth.saveAuth(data.token, data.user);
        showMessage('Login successful.', true);
        loginForm.reset();
        window.setTimeout(function () {
            window.location.href = Auth.getRedirectTarget('catalogue.html');
        }, 500);
    } catch (error) {
        showMessage('Unable to connect to the server.', false);
    } finally {
        submitButton.disabled = false;
    }
});
