import { useEffect, useState } from "react";
import api from "../api/axios";

export default function TodoList() {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");

    const token = localStorage.getItem("token");

    const fetchTodos = async () => {
        const res = await api.get("/todos", {
            headers: {Authorization: `Bearer ${token}`},
        });
        setTodos(res.data);
    };

    const addTodo = async () => {
        const res = await api.post("/todos", {text}, {
            headers: {Authorization: `Bearer ${token}`},
        });
        setTodos([...todos, res.data]);
        setText("");
    };

    const toggleTodo = async () => {
        const res = await api.put(`/todos/${id}`, {}, {
            headers: {Authorization: `Bearer ${token}`},
        });
        setTodos(todos.map(t => t._id === id ? res.data : t));
    };

    const deleteTodo = async (id) => {
        await api.delete(`/todos/${id}`, {
            headers: {Authorization: `Bearer ${token}`},
        });
        setTodos(todos.filter(t => t._id !== id));
    };

    useEffect(() => {fetchTodos(); }, []);

    return (
        <div>
            <h2>My To-Do List</h2>
            <input value={text} onChange={e => setText(e.target.value)}/>
            <button onClick={addTodo}>Add</button>
            <ul>
                {todos.map(todo => (
                    <li key={todo_id}>
                        <span
                            onClick={() => toggleTodo(todo._id)}
                            style={{textDecoration: todo.completed ? "line-through" : "none", cursor: "pointer"}}   
                        >
                            {todo.text}
                        </span>
                        <button onClick={() => deleteTodo(todo._id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}