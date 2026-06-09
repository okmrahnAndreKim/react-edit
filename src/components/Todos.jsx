import { useState } from 'react';

const initTodos = [
  { id: 1, text: '할일 1' },
  { id: 2, text: '할일 2' },
  { id: 3, text: '할일 3' },
  { id: 4, text: '할일 4' },
];

export default function Todos() {
  const [todos, setTodos] = useState(initTodos);

  function handleAdd(idx) {
    setTodos([
      ...todos.slice(0, idx),
      // 1970년 1월 1일부터 현재까지의 밀리세컨드로 id 다르게 넣기
      { id: Date.now(), text: '할일 5' },
      ...todos.slice(idx),
    ]);
  }

  return (
    <div>
      <button type="button" className="btn" onClick={() => handleAdd(5)}>
        추가
      </button>
      {todos.map((todo) => (
        <p key={todo.id}>{todo.text}</p>
      ))}
    </div>
  );
}
