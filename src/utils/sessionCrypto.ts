import CryptoJS from 'crypto-js';

export const USER_STORAGE_KEY = 'rejet_admin_user';
export const PERM_SESSION_KEY = 'rejet_admin_session';

const SECRET_KEY = (import.meta.env.VITE_API_SECRET || 'rejet_api_key_secure').trim();

export interface EncryptedSessionData {
  ctrlEmpId?: string | number;
  ctrlName?: string;
  ctrlUsername?: string;
  ctrlRole?: string;
  portal?: string;
  token?: string;
  rights?: any;
  featurePackage?: any;
  appFeaturePackage?: any;
  [key: string]: any;
}

const getStorageItem = (key: string): string | null => {
  try {
    return sessionStorage.getItem(key) || localStorage.getItem(key);
  } catch {
    return null;
  }
};

const setStorageItem = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
    sessionStorage.setItem(key, value);
  } catch (err) {
    console.error('Failed to set storage item:', err);
  }
};

const removeStorageItem = (key: string): void => {
  try {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  } catch (err) {
    console.error('Failed to remove storage item:', err);
  }
};

/**
 * Directly stores backend session data (encrypted or plain object) into storage without property duplication
 */
export const setRawEncryptedSession = (sessionData: any): void => {
  try {
    if (!sessionData) return;

    let payload: EncryptedSessionData = {};

    if (typeof sessionData === 'string') {
      if (sessionData.startsWith('{') || sessionData.startsWith('[')) {
        try { payload = JSON.parse(sessionData); } catch {}
      } else {
        try {
          const bytes = CryptoJS.AES.decrypt(sessionData, SECRET_KEY);
          const decryptedStr = bytes.toString(CryptoJS.enc.Utf8);
          if (decryptedStr) payload = JSON.parse(decryptedStr);
        } catch {}
      }
    } else if (typeof sessionData === 'object') {
      payload = sessionData;
    }

    setEncryptedSession(payload);
  } catch (err) {
    console.error('Failed to store session data:', err);
  }
};

/**
 * Separates user profile and permission/feature packages into 2 non-overlapping storage keys:
 * 1. rejet_admin_user: ctrlEmpId, ctrlName, ctrlUsername, ctrlRole, portal, token ONLY (id, name, username, role stripped)
 * 2. rejet_admin_session: rights, featurePackage, appFeaturePackage ONLY (sessionStorage ONLY)
 */
export const setEncryptedSession = (data: EncryptedSessionData): void => {
  try {
    if (!data) return;

    const { rights, featurePackage, appFeaturePackage, ...rawUserProfile } = data;

    // Filter minimal user profile to include ONLY ctrlEmpId, ctrlName, ctrlUsername, ctrlRole, portal, token
    const minimalUserProfile = {
      ctrlEmpId: rawUserProfile.ctrlEmpId || rawUserProfile.empId || rawUserProfile.id,
      ctrlName: rawUserProfile.ctrlName || rawUserProfile.empName || rawUserProfile.name,
      ctrlUsername: rawUserProfile.ctrlUsername || rawUserProfile.username,
      ctrlRole: rawUserProfile.ctrlRole || rawUserProfile.role,
      ...(rawUserProfile.portal ? { portal: rawUserProfile.portal } : {}),
      ...(rawUserProfile.token ? { token: rawUserProfile.token } : {}),
    };

    // 1. Store minimal user profile in rejet_admin_user (without id, name, username, role)
    if (Object.keys(minimalUserProfile).length > 0) {
      const existingUser = getEncryptedItem<any>(USER_STORAGE_KEY) || {};
      const updatedUser = { ...existingUser, ...minimalUserProfile };
      // Strip old legacy keys if present
      delete updatedUser.id;
      delete updatedUser.name;
      delete updatedUser.username;
      delete updatedUser.role;
      delete updatedUser.empId;
      delete updatedUser.empName;
      setEncryptedItem(USER_STORAGE_KEY, updatedUser);
    }

    // 2. Store rights & feature packages exclusively in rejet_admin_session (sessionStorage ONLY)
    if (rights !== undefined || featurePackage !== undefined || appFeaturePackage !== undefined) {
      const existingPerms = getSessionEncryptedItem<any>(PERM_SESSION_KEY) || {};
      const updatedPerms = {
        ...existingPerms,
        ...(rights !== undefined ? { rights } : {}),
        ...(featurePackage !== undefined ? { featurePackage } : {}),
        ...(appFeaturePackage !== undefined ? { appFeaturePackage } : {}),
      };
      setSessionEncryptedItem(PERM_SESSION_KEY, updatedPerms);
    }
  } catch (err) {
    console.error('Failed to store session data:', err);
  }
};

/**
 * Retrieves user profile and session packages, mapping ctrl fields to aliases in memory for component compatibility
 */
export const getEncryptedSession = (): EncryptedSessionData | null => {
  try {
    const userProfile = getEncryptedItem<any>(USER_STORAGE_KEY);
    const sessionPackage = getSessionEncryptedItem<any>(PERM_SESSION_KEY);

    if (!userProfile && !sessionPackage) return null;

    const baseProfile = userProfile || {};

    return {
      ...baseProfile,
      id: baseProfile.ctrlEmpId || baseProfile.id,
      name: baseProfile.ctrlName || baseProfile.name,
      username: baseProfile.ctrlUsername || baseProfile.username,
      role: baseProfile.ctrlRole || baseProfile.role,
      ...(sessionPackage || {}),
    };
  } catch (err) {
    console.error('Decryption failed:', err);
    return null;
  }
};

/**
 * Clears encrypted session data from storage
 */
export const clearEncryptedSession = (): void => {
  removeStorageItem(USER_STORAGE_KEY);
  removeStorageItem(PERM_SESSION_KEY);
};

/**
 * Encrypts and saves arbitrary data into local/session storage (or plain JSON if encryption disabled)
 */
export const setEncryptedItem = <T>(key: string, data: T): void => {
  try {
    const ENABLE_ENCRYPTION = import.meta.env.VITE_ENABLE_ENCRYPTION === 'true' || import.meta.env.VITE_ENABLE_ENCRYPTION === true;
    const jsonStr = JSON.stringify(data);
    if (ENABLE_ENCRYPTION) {
      const encrypted = CryptoJS.AES.encrypt(jsonStr, SECRET_KEY).toString();
      setStorageItem(key, encrypted);
    } else {
      setStorageItem(key, jsonStr);
    }
  } catch (err) {
    console.error(`Failed to set encrypted item [${key}]:`, err);
  }
};

/**
 * Retrieves and decrypts arbitrary data from local/session storage
 */
export const getEncryptedItem = <T>(key: string, defaultValue: T | null = null): T | null => {
  try {
    const raw = getStorageItem(key);
    if (!raw) return defaultValue;

    if (raw.startsWith('{') || raw.startsWith('[') || raw.startsWith('"')) {
      return JSON.parse(raw) as T;
    }

    const bytes = CryptoJS.AES.decrypt(raw, SECRET_KEY);
    const decryptedStr = bytes.toString(CryptoJS.enc.Utf8);
    if (!decryptedStr) return defaultValue;
    return JSON.parse(decryptedStr) as T;
  } catch (err) {
    console.error(`Failed to get encrypted item [${key}]:`, err);
    return defaultValue;
  }
};

/**
 * Clears item from storage
 */
export const removeEncryptedItem = (key: string): void => {
  removeStorageItem(key);
};

/**
 * Encrypts and saves arbitrary data into sessionStorage ONLY (cleared when app/browser is closed)
 */
export const setSessionEncryptedItem = <T>(key: string, data: T): void => {
  try {
    const ENABLE_ENCRYPTION = import.meta.env.VITE_ENABLE_ENCRYPTION === 'true' || import.meta.env.VITE_ENABLE_ENCRYPTION === true;
    const jsonStr = JSON.stringify(data);
    if (ENABLE_ENCRYPTION) {
      const encrypted = CryptoJS.AES.encrypt(jsonStr, SECRET_KEY).toString();
      sessionStorage.setItem(key, encrypted);
    } else {
      sessionStorage.setItem(key, jsonStr);
    }
    try { localStorage.removeItem(key); } catch {}
  } catch (err) {
    console.error(`Failed to set session encrypted item [${key}]:`, err);
  }
};

/**
 * Retrieves and decrypts arbitrary data from sessionStorage ONLY
 */
export const getSessionEncryptedItem = <T>(key: string, defaultValue: T | null = null): T | null => {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return defaultValue;

    if (raw.startsWith('{') || raw.startsWith('[') || raw.startsWith('"')) {
      return JSON.parse(raw) as T;
    }

    const bytes = CryptoJS.AES.decrypt(raw, SECRET_KEY);
    const decryptedStr = bytes.toString(CryptoJS.enc.Utf8);
    if (!decryptedStr) return defaultValue;
    return JSON.parse(decryptedStr) as T;
  } catch (err) {
    console.error(`Failed to get session encrypted item [${key}]:`, err);
    return defaultValue;
  }
};
