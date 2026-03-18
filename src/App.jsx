import "./App.css";
import { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);

  function handleAddTodo() {
    if (title === "") return;
    const newTodo = {
      id: Date.now(),
      title: title,
      completed: false,
      createdAt: new Date().toLocaleString(),
    };

    setTodos([...todos, newTodo]);

    setTitle("");
  }

  function handleDoneTodo(id) {
    const doneTodo = todos.map((t) => {
      if (t.id === id) {
        return {
          ...t,
          completed: !t.completed,
        };
      }
      return t;
    });

    setTodos(doneTodo);
  }

  function handleDeleteTodo(id) {
    const newTodos = todos.filter((t) => {
      return t.id !== id;
    });
    setTodos(newTodos);
  }

  // console.log(title);

  return (
    <>
      <h1>Todo List</h1>
      <input
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
        }}
      />
      <button onClick={handleAddTodo}>추가</button>
      <ul>
        {todos.map((t) => {
          return (
            <li key={t.id}>
              {t.title}
              {t.createdAt}
              <button onClick={() => handleDoneTodo(t.id)}>완료</button>
              <button onClick={() => handleDeleteTodo(t.id)}>삭제</button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default App;
