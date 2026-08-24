import {
    createContext,
    useContext,
    useState
} from "react";

import api from "../api";


// ==========================
// CREATE CONTEXT
// ==========================

const AuthContext = createContext();


// ==========================
// AUTH PROVIDER
// ==========================

export function AuthProvider({ children }) {

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    const [user, setUser] = useState(() => {

        const savedUser =
            localStorage.getItem("user");

        return savedUser
            ? JSON.parse(savedUser)
            : null;
    });


    // ==========================
    // LOGIN
    // ==========================

    async function login(email, password) {

        const response = await api.post(
            "/auth/login",
            {
                email,
                password
            }
        );

        const {
            token,
            user
        } = response.data;


        // Save token
        localStorage.setItem(
            "token",
            token
        );


        // Save user
        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );


        // Update React state
        setToken(token);

        setUser(user);


        return response.data;
    }


    // ==========================
    // LOGOUT
    // ==========================

    function logout() {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        setToken(null);

        setUser(null);
    }


    // ==========================
    // AUTH STATUS
    // ==========================

    const isAuthenticated =
        !!token;


    // ==========================
    // PROVIDER
    // ==========================

    return (

        <AuthContext.Provider
            value={{
                token,
                user,
                login,
                logout,
                isAuthenticated
            }}
        >

            {children}

        </AuthContext.Provider>
    );
}


// ==========================
// USE AUTH HOOK
// ==========================

export function useAuth() {

    return useContext(AuthContext);
}