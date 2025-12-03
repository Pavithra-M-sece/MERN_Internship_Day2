import React, { useState, useRef, useEffect } from "react";

export default function TodoItem({ todo, toggleTodo, deleteTodo, startEdit, isEditing, saveEdit }) {
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  function onSave() {
    saveEdit(todo.id, editText);
  }

  function onKey(e) {
    if (e.key === "Enter") onSave();
    if (e.key === "Escape") {
      setEditText(todo.text);
      saveEdit(todo.id, todo.text); // cancel edit
    }
  }

  return (
    <li className="todo-item">
      <label className={`checkbox ${todo.completed ? "checked" : ""}`}>
        <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)} />
        <span className="checkmark" />
      </label>

      {!isEditing ? (
        <>
          <span className={`text ${todo.completed ? "done" : ""}`}>{todo.text}</span>
          <div className="actions">
            <button className="small" onClick={() => startEdit(todo.id)}>Edit</button>
            <button className="small danger" onClick={() => deleteTodo(todo.id)}>Delete</button>
          </div>
        </>
      ) : (
        <>
          <input
            ref={inputRef}
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={onKey}
            onBlur={onSave}
          />
        </>
      )}
    </li>
  );
}
