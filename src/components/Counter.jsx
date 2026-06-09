import { useState } from 'react';

export default function Counter() {
  const [number, setNumber] = useState(0);

  function handleClick() {
    // setNumber(number + 3);
    // 한번에 렌더링에서 변경된 상태를 바로 사용할 경우
    setNumber((prev) => prev + 1);
    setNumber((prev) => prev + 1);
    setNumber((prev) => prev + 1);
  }

  return (
    <div>
      <span>{number}</span>
      <button className="btn" type="button" onClick={handleClick}>
        +3
      </button>
    </div>
  );
}
