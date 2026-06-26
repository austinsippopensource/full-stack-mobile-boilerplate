import { createContext, useEffect, useState } from 'react';
import * as Keychain from 'react-native-keychain';
import { REACT_APP_BASE_API_URL } from '@env';

export const AuthContext = createContext();

const KEYCHAIN_SERVICE = 'com.AppBoilerplate.refreshtoken';

export const AuthProvider = ({ children }) => {
    const [userToken, setUserToken] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);
    const [loginError, setLoginError] = useState('');

    async function storeRefreshToken(refreshToken) {
        await Keychain.setGenericPassword('refreshToken', refreshToken, {
            service: KEYCHAIN_SERVICE,
            accessible: Keychain.ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY,
        });
    }

    async function deleteRefreshToken() {
        await Keychain.resetGenericPassword({ service: KEYCHAIN_SERVICE });
    }

    async function getRefreshToken() {
        const creds = await Keychain.getGenericPassword({ service: KEYCHAIN_SERVICE });
        return creds ? creds.password : null;
    }

    // Clears all local auth state without making a server call.
    // Used when the refresh token is expired/invalid — no point calling logout
    // since the server session is already dead.
    async function clearSession() {
        await deleteRefreshToken();
        setUserToken(null);
        setCurrentUser(null);
    }

    async function attemptTokenRefresh() {
        try {
            const refreshToken = await getRefreshToken();
            if (!refreshToken) return null;

            const res = await fetch(`${REACT_APP_BASE_API_URL}/refresh-token`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refreshToken }),
            });

            if (!res.ok) return null;

            const data = await res.json();
            if (!data.accessToken) return null;

            setUserToken(data.accessToken);
            return data.accessToken;
        } catch (err) {
            console.error('Token refresh failed:', err);
            return null;
        }
    }

    async function loadSessionFromStorage() {
        try {
            const refreshToken = await getRefreshToken();
            if (!refreshToken) return;

            const res = await fetch(`${REACT_APP_BASE_API_URL}/refresh-token`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refreshToken }),
            });

            if (!res.ok) return;
            const data = await res.json();
            if (!data.accessToken) return;

            setUserToken(data.accessToken);

            const profileRes = await fetch(`${REACT_APP_BASE_API_URL}/refreshProfile`, {
                headers: { Authorization: `Bearer ${data.accessToken}` },
            });

            if (profileRes.ok) {
                const user = await profileRes.json();
                setCurrentUser(user);
            }
        } catch (e) {
            console.log('No valid session in Keychain');
        }
    }

    useEffect(() => {
        loadSessionFromStorage();
    }, []);

    // Fetch wrapper that auto-refreshes the access token on 401.
    // If the refresh token is also expired/invalid, clears the session
    // so the user is sent back to the login screen automatically.
    async function apiFetch(url, options = {}) {
        options.headers = options.headers || {};
        if (userToken) {
            options.headers['Authorization'] = `Bearer ${userToken}`;
        }

        let response = await fetch(url, options);

        if (response.status === 401) {
            const newToken = await attemptTokenRefresh();
            if (!newToken) {
                // Refresh token is gone or expired — force the user back to login
                await clearSession();
                return response;
            }

            options.headers['Authorization'] = `Bearer ${newToken}`;
            response = await fetch(url, options);
        }

        return response;
    }

    const login = async (email, password) => {
        try {
            const response = await fetch(`${REACT_APP_BASE_API_URL}/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    platform: 'mobile',
                },
                body: JSON.stringify({ username: email, password }),
            });

            if (response.ok) {
                const data = await response.json();
                await storeRefreshToken(data.refreshToken);
                setLoginError('');
                setUserToken(data.token);
                setCurrentUser(data);
            } else {
                const err = await response.json();
                setLoginError(err.message || 'Login failed');
            }
        } catch (err) {
            console.error('Login error:', err);
            setLoginError('Something went wrong, please try again');
        }
    };

    const logout = async () => {
        try {
            await apiFetch(`${REACT_APP_BASE_API_URL}/logout`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userToken}`,
                },
            });
        } catch (err) {
            console.error('Logout error:', err);
        }
        await clearSession();
        return true;
    };

    return (
        <AuthContext.Provider value={{ userToken, currentUser, login, logout, loginError, apiFetch }}>
            {children}
        </AuthContext.Provider>
    );
};
