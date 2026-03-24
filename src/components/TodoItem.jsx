// 할 일 항목 낱개
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <ul>
      {notCompletedTodos.map((todo) => {
        return (
          <li key={todo.id}>
            <div>{`제목: ${todo.title}`}</div>
            <div>{`생성 날짜: ${todo.createdAt}`}</div>
            <button
              onClick={() => {
                onToggle(todo.id);
              }}
            >
              완료
            </button>
            <button
              onClick={() => {
                onDelete(todo.id);
              }}
            >
              삭제
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default Todoitem;
