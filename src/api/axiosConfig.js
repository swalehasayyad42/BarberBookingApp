import axios from 'axios';

// Empty = same origin (monolith deploy). Local dev uses localhost via .env.local
const raw = process.env.REACT_APP_API_URL;
const baseURL = raw && raw.trim() ? raw : (window.location.origin);

export default axios.create({
    baseURL: baseURL.endsWith('/') ? baseURL : `${baseURL}/`,
    headers: {
        'Content-Type': 'application/json',
    },
});
