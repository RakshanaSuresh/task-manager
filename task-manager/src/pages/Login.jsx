import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const { login } = useAuth();


    async function handleLogin(e) {

        e.preventDefault();

        try {

            setError("");
            setLoading(true);

            // AuthContext handles the API request
            // and saves the JWT token
            await login(email, password);

            // Login successful
            navigate("/dashboard");

        } catch (error) {

            console.error(
                "Login error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Login failed"
            );

        } finally {

            setLoading(false);

        }
    }


    return (

        <div className="auth-container">

            <h1>Login</h1>

            {error && (
                <p className="error">
                    {error}
                </p>
            )}

            <form onSubmit={handleLogin}>

                <div>

                    <label>
                        Email
                    </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />

                </div>


                <div>

                    <label>
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                    />

                </div>


                <button
                    type="submit"
                    disabled={loading}
                >

                    {loading
                        ? "Logging in..."
                        : "Login"
                    }

                </button>

            </form>


            <p>

                Don't have an account?{" "}

                <button
                    type="button"
                    onClick={() =>
                        navigate("/register")
                    }
                >
                    Register
                </button>

            </p>

        </div>
    );
}

export default Login;