import { useState } from "react";
import api from "../api/axios";
import "../App.css";

export default function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async () => {
        try {
            await api.post("/auth/register", {username, password});
            setMessage("Registration was successful");
        } catch (err) {
            setMessage(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div>
            <h2>Register</h2>
            <input placeholder="Username" onChange={e => setUsername(e.target.value)}/>
            <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)}/>
            <p style={{color: "red"}}>{message}</p>
            <button onClick={handleRegister}>Register</button>
        </div>
    );
}
