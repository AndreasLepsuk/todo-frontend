import { useState } from "react";
import Login from "./components/login";
import Register from "./components/register";
import TodoList from "./components/todoList";

export default function App() {
    const [user, setUser] = useState(localStorage.getItem("token") ? "User" :null);
    const [view, setView] = useState("login");

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    if (!user) {
        return (
            <div>
                {view === "login" ? <Login setUser={setUser} /> : <Register />}
                <button onClick={() => setView(view === "login" ? "register" : "login")}>
                    {view === "login" ? "Go to Register" : "Go to Login"}
                </button>
            </div>
        );
    }

    return (
        <div>
            <button onClick={logout}>Logout</button>
            <TodoList />
        </div>
    );
}