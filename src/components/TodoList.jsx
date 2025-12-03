import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, toggleTodo, deleteTodo, startEdit, editingId, saveEdit }) {
  if (!todos.length) return <p className="empty">No todos — add something.</p>;

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          startEdit={startEdit}
          isEditing={editingId === todo.id}
          saveEdit={saveEdit}
        />
      ))}
    </ul>
  );
}
