import { useEffect, useState, useMemo } from "react";
import api from "../api/axios";
import "../App.css";

export default function TodoList() {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");

    const token = localStorage.getItem("token");
    const auth = useMemo(
        () => ({ headers: { Authorization: `Bearer ${token}` } }),
        [token]
    );

    const addTodo = async () => {
        const res = await api.post("/todos", { text }, auth);
        setTodos([...todos, res.data]);
        setText("");
    };

    const toggleTodo = async (id) => {
        const res = await api.put(`/todos/${id}`, {}, auth);
        setTodos(todos.map((t) => (t._id === id ? res.data : t)));
    };

    const deleteTodo = async (id) => {
        try{
            await api.delete(`/todos/${id}`, auth);
            setTodos(todos.filter((t) => t._id !== id));
        } catch (err) {
            const msg = err.response?.data?.message || err.message || "Delete failed";
            console.error("Delete failed:", msg);
            alert(msg);
        }
    };

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const res = await api.get("/todos", auth);
                if (!cancelled) setTodos(res.data);
            } catch (e) {
                console.error("Failed to fetch todos:", e);
            }
        })();
        return () => { cancelled = true; };
    }, [auth]);

    return (
        <div>
            <h2>My To-Do List</h2>
            <input 
                value={text} 
                onChange={e => setText(e.target.value)}
                placeholder="Add a new task..."
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        e.preventDefault();
                        if (text.trim()) addTodo();
                    }
                }}/>
            <button onClick={addTodo}>Add</button>
            <ul className="todo-list">
                {todos.map(todo => (
                    <li className={`todo-item ${todo.completed ? "completed" : ""}`} key={todo._id}>
                        <span onClick={() => toggleTodo(todo._id)} className="todo-text">
                            {todo.text}
                        </span>
                        <button className="task-delete-btn" onClick={() => deleteTodo(todo._id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}