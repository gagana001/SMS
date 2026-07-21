import { createContext, useState, useEffect } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const token = localStorage.getItem("access");
        const userData=localStorage.getItem("user");

        if (token && userData) {

            setUser(
            JSON.parse(userData)
            );

        }

        setLoading(false);

    }, []);

    const login = async (username, password) => {

        try {

            const response = await api.post(
                "/token/",
                {
                    username,
                    password,
                }
            );

            localStorage.setItem(
                "access",
                response.data.access
            );

            localStorage.setItem(
                "refresh",
                response.data.refresh
            );

            localStorage.setItem("user",JSON.stringify(response.data.user));

            setUser(response.data.user);

            return {
                success: true,
            };

        }

        catch {

            return {
                success: false,
            };

        }

    };

    const logout = () => {

        localStorage.removeItem("access");

        localStorage.removeItem("refresh");

        setUser(null);

    };

    return (

        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                loading,
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}