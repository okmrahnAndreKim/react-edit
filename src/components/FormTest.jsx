import { useState } from 'react';

export default function FormTest() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  function handleChangeFirstName(e) {
    setFirstName(e.target.value);
  }

  function handleChangeLastName(e) {
    setLastName(e.target.value);
  }

  function handleReset() {
    setFirstName('');
    setLastName('');
  }
  return (
    <div>
      <form onSubmit={(e) => e.preventDefault()}>
        <div>
          <input
            type="text"
            placeholder="first name"
            onChange={handleChangeFirstName}
            value={firstName}
          />
          <input
            type="text"
            placeholder="last name"
            onChange={handleChangeLastName}
            value={lastName}
          />
        </div>
        <p>
          Hi {firstName} {lastName}
        </p>
        <button type="submit" onClick={handleReset} className="btn">
          reset
        </button>
      </form>
    </div>
  );
}
