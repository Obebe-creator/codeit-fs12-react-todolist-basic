// 입력 폼
function TodoForm({ title, onAdd, setTitle }) {
  return (
    <>
      <input
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
        }}
      />
      <button onClick={onAdd}>추가</button>
    </>
  );
}

export default TodoForm;
