const registerForm = document.getElementById('register-form');
const registerMessage = document.getElementById('register-message');
const redirect = new URLSearchParams(window.location.search).get('redirect');

if (redirect) {
    document.querySelector('.auth-switch a').href =
        `login.html?redirect=${encodeURIComponent(redirect)}`;
}

function showMessage(message, isSuccess) {
    registerMessage.textContent = message;
    registerMessage.classList.toggle('success', Boolean(isSuccess));
}

registerForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const submitButton = registerForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    showMessage('Creating account...', true);

    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    try {
        const registrationResponse = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        const registrationData = await registrationResponse.json();

        if (!registrationResponse.ok) {
            showMessage(registrationData.message || 'Unable to register.', false);
            return;
        }

        const loginResponse = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const loginData = await loginResponse.json();

        if (!loginResponse.ok) {
            showMessage(loginData.message || 'Account created, but login failed.', false);
            return;
        }

        Auth.saveAuth(loginData.token, loginData.user);
        showMessage('Registration successful. Logging you in...', true);
        registerForm.reset();
        window.setTimeout(function () {
            window.location.href = Auth.getRedirectTarget('catalogue.html');
        }, 500);
    } catch (error) {
        showMessage('Unable to connect to the server.', false);
    } finally {
        submitButton.disabled = false;
    }
});
