import React, { useState, useEffect } from "react";
import TodoList from "./components/TodoList";
import "./styles/app.css";

/*
 Features:
 - Add todo
 - Toggle complete
 - Delete
 - Edit
 - Filter (All / Active / Completed)
 - Persist in localStorage
*/

const LOCAL_KEY = "my-todo-list-v1";

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | completed
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTodo = {
      id: Date.now().toString(),
      text: trimmed,
      completed: false,
    };
    setTodos((t) => [newTodo, ...t]);
    setText("");
  }

  function toggleTodo(id) {
    setTodos((t) => t.map(td => td.id === id ? {...td, completed: !td.completed} : td));
  }

  function deleteTodo(id) {
    setTodos((t) => t.filter(td => td.id !== id));
  }

  function startEdit(id) {
    setEditingId(id);
  }

  function saveEdit(id, newText) {
    const trimmed = newText.trim();
    if (!trimmed) {
      // if empty after edit, delete
      deleteTodo(id);
    } else {
      setTodos((t) => t.map(td => td.id === id ? {...td, text: trimmed} : td));
    }
    setEditingId(null);
  }

  function clearCompleted() {
    setTodos((t) => t.filter(td => !td.completed));
  }

  function filteredTodos() {
    if (filter === "active") return todos.filter(t => !t.completed);
    if (filter === "completed") return todos.filter(t => t.completed);
    return todos;
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Todo</h1>

        <form onSubmit={addTodo} className="add-form">
          <input
            className="input"
            placeholder="Add new todo..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="btn" type="submit">Add</button>
        </form>

        <div className="controls">
          <div className="filters">
            <button className={filter==="all" ? "active" : ""} onClick={() => setFilter("all")}>All</button>
            <button className={filter==="active" ? "active" : ""} onClick={() => setFilter("active")}>Active</button>
            <button className={filter==="completed" ? "active" : ""} onClick={() => setFilter("completed")}>Completed</button>
          </div>
          <button className="clear" onClick={clearCompleted}>Clear completed</button>
        </div>

        <TodoList
          todos={filteredTodos()}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          startEdit={startEdit}
          editingId={editingId}
          saveEdit={saveEdit}
        />

        <div className="footer">
          <span>{todos.filter(t => !t.completed).length} items left</span>
        </div>
      </div>
    </div>
  );
}
