import { useState } from "react";
import api from "../api/axios";

export default function Login({serUser}) {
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
            <input placeholder="Username" onChange={e => setUsername(e.target.value)}/>
            <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)}/>
            <button onClick={handeLogin}>Login</button>
            {error && <P style={{color: "red"}}>{error}</P>}
        </div>
    );
}