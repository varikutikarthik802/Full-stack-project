const API_BASE = '/api';

function getToken() {
    return localStorage.getItem('campussphere-token');
}

async function request(endpoint, options = {}) {
    const token = getToken();
    const headers = { 'Content-Type': 'application/json', ...options.headers };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    try {
        const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
        const data = await res.json();

        if (!res.ok) {
            console.error(`API Error [${res.status}] ${endpoint}:`, data);
            throw { status: res.status, ...data };
        }
        return data;
    } catch (error) {
        console.error(`API Request Failed [${endpoint}]:`, error);
        throw error;
    }
}

const api = {
    get: (url) => request(url),
    post: (url, body) => request(url, { method: 'POST', body: JSON.stringify(body) }),
    put: (url, body) => request(url, { method: 'PUT', body: JSON.stringify(body) }),
    patch: (url, body) => request(url, { method: 'PATCH', body: JSON.stringify(body) }),
    del: (url) => request(url, { method: 'DELETE' }),
};

export default api;
