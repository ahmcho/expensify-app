const TOKEN_KEY = 'expensify.token';

// localStorage can be blocked (private mode, disabled site data), so every access is guarded
export const getStoredToken = () => {
    try {
        return localStorage.getItem(TOKEN_KEY);
    } catch (error) {
        return null;
    }
};

export const storeToken = (token) => {
    try {
        localStorage.setItem(TOKEN_KEY, token);
    } catch (error) {
        // the session still works for this page load
    }
};

export const clearStoredToken = () => {
    try {
        localStorage.removeItem(TOKEN_KEY);
    } catch (error) {
        // nothing stored to clear
    }
};

export const request = async (method, path, body, token = getStoredToken()) => {
    const headers = { 'Content-Type': 'application/json' };
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }
    const response = await fetch(`/api${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
    }
    return data;
};
