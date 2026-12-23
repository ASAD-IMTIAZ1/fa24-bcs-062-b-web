const Auth = (function () {
    const TOKEN_KEY = 'nikeAuthToken';
    const USER_KEY = 'nikeAuthUser';

    function getToken() {
        return localStorage.getItem(TOKEN_KEY);
    }

    function getUser() {
        try {
            return JSON.parse(localStorage.getItem(USER_KEY)) || null;
        } catch (error) {
            return null;
        }
    }

    function saveAuth(token, user) {
        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        updateNavigation();
    }

    function clearAuth() {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        updateNavigation();
    }

    function logout() {
        clearAuth();
        window.location.href = 'index.html';
    }

    async function authenticatedFetch(url, options) {
        const token = getToken();
        const requestOptions = Object.assign({}, options || {});
        const headers = new Headers(requestOptions.headers || {});

        if (token) {
            headers.set('x-auth-token', token);
        }

        requestOptions.headers = headers;
        const response = await fetch(url, requestOptions);

        if (response.status === 401) {
            clearAuth();
        }

        return response;
    }

    function updateNavigation() {
        document.querySelectorAll('#auth-nav').forEach(function (container) {
            container.innerHTML = '';

            const user = getUser();
            if (user) {
                const greeting = document.createElement('span');
                greeting.className = 'auth-greeting';
                greeting.textContent = `Hi, ${user.name}`;

                const logoutButton = document.createElement('button');
                logoutButton.type = 'button';
                logoutButton.className = 'auth-link auth-logout';
                logoutButton.textContent = 'Logout';
                logoutButton.addEventListener('click', logout);

                container.append(greeting, logoutButton);
            } else {
                const loginLink = document.createElement('a');
                loginLink.className = 'auth-link';
                loginLink.href = 'login.html';
                loginLink.textContent = 'Login';

                const registerLink = document.createElement('a');
                registerLink.className = 'auth-link';
                registerLink.href = 'register.html';
                registerLink.textContent = 'Register';

                container.append(loginLink, registerLink);
            }
        });
    }

    function redirectToLogin() {
        const redirect = window.location.pathname.split('/').pop() || 'index.html';
        window.location.href = `login.html?redirect=${encodeURIComponent(redirect)}`;
    }

    function getRedirectTarget(fallback) {
        const requested = new URLSearchParams(window.location.search).get('redirect');
        if (!requested) return fallback;

        const allowedPages = ['index.html', 'catalogue.html', 'cart.html', 'product.html'];
        const page = requested.split('?')[0];
        return allowedPages.includes(page) ? requested : fallback;
    }

    document.addEventListener('DOMContentLoaded', updateNavigation);

    return {
        getToken,
        getUser,
        saveAuth,
        clearAuth,
        logout,
        authenticatedFetch,
        updateNavigation,
        redirectToLogin,
        getRedirectTarget
    };
})();
