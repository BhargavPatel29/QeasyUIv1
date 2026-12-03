import axios from 'axios';
import HmacSHA256 from 'crypto-js/hmac-sha256';
import CryptoJS from 'crypto-js';
import { getEncryptedSession, setRawEncryptedSession, getEncryptedItem } from '@/utils/sessionCrypto';

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_SECRET = (import.meta.env.VITE_API_SECRET || "").trim();
const ENABLE_ENCRYPTION = import.meta.env.VITE_ENABLE_ENCRYPTION === 'true' || import.meta.env.VITE_ENABLE_ENCRYPTION === true;

export const getDocUrl = (docPath: string) => {
    if (!docPath) return "";
    if (docPath.startsWith('http')) return docPath;
    
    // In production, we use relative paths handled by proxy
    // In development, we point to the backend port
    const baseUrl = import.meta.env.VITE_DOCS_URL || (import.meta.env.PROD ? "" : "http://localhost:5000");
    const normalizedPath = docPath.startsWith('/') ? docPath.substring(1) : docPath;
    return `${baseUrl}/${normalizedPath}`;
};

/**
 * Generates HMAC signature for API request security
 */
const generateSecurityHeaders = (path: string) => {
    const timestamp = Date.now().toString();
    const payload = `${timestamp}:${path}:rejet-admin-portal`;
    const signature = HmacSHA256(payload, API_SECRET).toString();

    return {
        'X-App-Source': 'rejet-admin-portal',
        'X-App-Timestamp': timestamp,
        'X-App-Signature': signature,
    };
};

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    }
});

// Add a request interceptor to attach auth token + security headers
api.interceptors.request.use(
    (config) => {
        // Generate HMAC security headers for every request
        const urlPath = (config.url || '/').split('?')[0]; // Strip query params
        // Ensure path starts with /api
        const apiPath = urlPath.startsWith('/api') ? urlPath : `/api${urlPath.startsWith('/') ? '' : '/'}${urlPath}`;
        const securityHeaders = generateSecurityHeaders(apiPath);
        Object.assign(config.headers, securityHeaders);

        // Attach auth token if logged in
        const session = getEncryptedSession() || getEncryptedItem<any>('rejet_admin_user');
        if (session?.token) {
            config.headers.Authorization = `Bearer ${session.token}`;
        } else {
            const savedUser = localStorage.getItem("rejet_admin_user");
            if (savedUser) {
                try {
                    const user = JSON.parse(savedUser);
                    if (user.token) {
                        config.headers.Authorization = `Bearer ${user.token}`;
                    }
                } catch {}
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle encrypted payload decryption & 401/403
api.interceptors.response.use(
    (response) => {
        // Automatically decrypt encrypted API response payload if encryption is enabled or encData payload is present
        if (response.data && response.data.encData) {
            try {
                const bytes = CryptoJS.AES.decrypt(response.data.encData, API_SECRET);
                const decryptedStr = bytes.toString(CryptoJS.enc.Utf8);
                if (decryptedStr) {
                    response.data = JSON.parse(decryptedStr);
                }
            } catch (e) {
                console.error("Failed to decrypt API response data:", e);
            }
        }

        if (response.data && response.data.encryptedSession) {
            try {
                setRawEncryptedSession(response.data.encryptedSession);
            } catch (e) {
                console.error("Failed to update encrypted session from response:", e);
            }
        }
        return response;
    },
    (error) => {
        // Automatically decrypt encrypted API error payload if encryption is enabled or encData payload is present
        if (error.response?.data && error.response.data.encData) {
            try {
                const bytes = CryptoJS.AES.decrypt(error.response.data.encData, API_SECRET);
                const decryptedStr = bytes.toString(CryptoJS.enc.Utf8);
                if (decryptedStr) {
                    error.response.data = JSON.parse(decryptedStr);
                }
            } catch (e) {
                console.error("Failed to decrypt API error data:", e);
            }
        }

        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            // Uncomment to logout on unauthorized
            // clearEncryptedSession();
            // window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export const getAuthHeaders = () => {
    const session = getEncryptedSession() || getEncryptedItem<any>('rejet_admin_user');
    let token = session?.token || "";
    if (!token) {
        const savedUser = localStorage.getItem("rejet_admin_user");
        if (savedUser) {
            try {
                const user = JSON.parse(savedUser);
                token = user.token || "";
            } catch {}
        }
    }

    // Generate security headers for standalone calls
    const securityHeaders = generateSecurityHeaders('/api');

    return {
        "Content-Type": "application/json",
        ...securityHeaders,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
};

export default api;
