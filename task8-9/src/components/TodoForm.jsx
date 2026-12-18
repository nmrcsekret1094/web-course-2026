
import { useState } from 'react';

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedText = text.trim();

    if (trimmedText === '') {
      return;
    }

    onAdd(trimmedText);
    setText('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Введите новую задачу..."
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <button type="submit">
        Добавить
      </button>


    </form>
  );
}

export default TodoForm;
