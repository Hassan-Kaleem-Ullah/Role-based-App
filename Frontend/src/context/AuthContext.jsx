 import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    async function checkAuth() {
        try {
            const response = await axios.get(
                '/api/auth/me',
                { withCredentials: true }
            );

            setUser(response.data.user);

        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        checkAuth();
    }, []);

    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{
            user,
            setUser,
            loading,
            isAuthenticated,
            checkAuth
        }}>
            {children}
        </AuthContext.Provider>
    );
}