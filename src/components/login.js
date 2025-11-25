import { useState } from "react";
import api from "../api/axios";
import "../App.css";

export default function Login({setUser}) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handeLogin = async () => {
        try {
            const res = await api.post("/auth/login", {username, password});
            localStorage.setItem("token", res.data.token);
            setUser(res.data.username);
        }   catch (err) {
            setError(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)}/>
            <input placeholder="Password" value={password} type="password" onChange={e => setPassword(e.target.value)}/>
            {error && <p style={{color: "red"}}>{error}</p>}
            <button onClick={handeLogin}>Login</button>
        </div>
    );
}