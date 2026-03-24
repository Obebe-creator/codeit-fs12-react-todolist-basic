import "./App.css";
import { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);

  // 할 일 추가 함수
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

  // 할 일 목록 / 완료 목록 분리 표시
  const notCompletedTodos = todos.filter((t) => {
    return t.completed === false;
  });
  const completedTodos = todos.filter((t) => {
    return t.completed === true;
  });

  // 완료 / 취소 처리
  function handleDoneTodo(id) {
    const newTodos = todos.map((t) => {
      if (t.id === id) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });

    setTodos(newTodos);
  }

  // 할 일 삭제 함수
  function handleDeleteTodo(id) {
    const newTodos = todos.filter((t) => {
      return t.id !== id;
    });

    setTodos(newTodos);
  }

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
      <h2> --- 할 일 목록 --- </h2>
      <ul>
        {notCompletedTodos.map((t) => {
          return (
            <li key={t.id}>
              <div>{`제목: ${t.title}`}</div>
              <div>{`생성 날짜: ${t.createdAt}`}</div>
              <button
                onClick={() => {
                  handleDoneTodo(t.id);
                }}
              >
                완료
              </button>
              <button
                onClick={() => {
                  handleDeleteTodo(t.id);
                }}
              >
                삭제
              </button>
            </li>
          );
        })}
      </ul>
      <h2> --- 완료 목록 ---</h2>
      <ul>
        {completedTodos.map((t) => {
          return (
            <li key={t.id}>
              {t.title}
              <button
                onClick={() => {
                  handleDoneTodo(t.id);
                }}
              >
                취소
              </button>
              <button
                onClick={() => {
                  handleDeleteTodo(t.id);
                }}
              >
                삭제
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default App;
