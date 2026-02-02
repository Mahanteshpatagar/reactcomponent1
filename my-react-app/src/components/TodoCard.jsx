import React from "react";

export default function TodoCard({ todo, onComplete, onDelete }) {
  return (
    <div className="todo-card">
      <div className="todo-left">
        <span className="priority">🔥</span>
        <div>
          <h3 className={todo.completed ? "done" : ""}>
            {todo.title}
          </h3>
          {todo.description && <p>{todo.description}</p>}
        </div>
      </div>

      <div className="todo-right">
        <div className="actions">
          <button>✏️</button>
          <button onClick={() => onComplete(todo.id)}>✔️</button>
          <button onClick={() => onDelete(todo.id)}>🗑️</button>
        </div>
        <span className="date">{todo.date}</span>
      </div>
    </div>
  );
}
