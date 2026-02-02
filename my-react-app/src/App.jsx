


import React, { useState } from "react";
import TodoCard from "./components/TodoCard";
import FloatingButton from "./components/FloatingButton";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      title: "Take out the trash",
      description: "It's very important to take the trash otherwise it's ruined",
      date: "23/05/2019",
      completed: false
    },
    {
      id: 2,
      title: "Code a todo app",
      description: "",
      date: "23/05/2019",
      completed: false
    },
    {
      id: 3,
      title: "Learn Adobe softwares",
      description: "Illustrator | Premiere | After Effects",
      date: "23/05/2019",
      completed: false
    }
  ]);

  const toggleComplete = (id) => {
    setTodos(
      todos.map(todo =
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="app">
      {todos.map(todo => (
        <TodoCard
          key={todo.id}
          todo={todo}
          onComplete={toggleComplete}
          onDelete={deleteTodo}
        />
      ))}
      <FloatingButton />
    </div>
  );
}
