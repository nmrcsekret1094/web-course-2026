
import { useState, useEffect } from 'react';

import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Filters from './components/Filters';
import Stats from './components/Stats';

const STORAGE_KEY = 'todo-react-tasks';

function App() {

  const [todos, setTodos] = useState([]);
  const clear1 = () => {setTodos([]); };
  const [filter, setFilter] = useState('all');

  const [sortBy, setSortBy] = useState('newest');

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedTodos = localStorage.getItem(STORAGE_KEY);

      if (savedTodos) {
        const parsedTodos = JSON.parse(savedTodos);

        if (Array.isArray(parsedTodos)) {
          setTodos(parsedTodos);
        }
      }
    } catch (error) {
      console.error('Ошибка загрузки задач:', error);
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(todos)
      );
    } catch (error) {
      console.error('Ошибка сохранения задач:', error);
    }
  }, [todos, isLoaded]);

  const handleAdd = (text) => {
    const newTodo = {
      id: window.crypto?.randomUUID
        ? window.crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
      text: text,
      completed: false,
      createdAt: Date.now()
    };

    setTodos((prevTodos) => [
      newTodo,
      ...prevTodos
    ]);
  };

  const handleToggle = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const handleDelete = (id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  };



  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') {
      return !todo.completed;
    }

    if (filter === 'completed') {
      return todo.completed;
    }

    return true;
  });

  const sortedTodos = [...filteredTodos].sort((a, b) => {
    if (sortBy === 'alphabet') {
      return a.text.localeCompare(b.text, 'ru', {
        sensitivity: 'base'
      });
    }

    if (sortBy === 'newest') {
      return b.createdAt - a.createdAt;
    }

    if (sortBy === 'oldest') {
      return a.createdAt - b.createdAt;
    }

    return 0;
  });

  return (
    <main className="app">
      <section className="todo-card">

        <p className="app-label">
          Лабораторная работа №10–11
        </p>

        <h1>Мой список задач</h1>

        <p className="subtitle">
          Добавляй задачи, отмечай выполнение
          и управляй своим списком.
        </p>

        <TodoForm onAdd={handleAdd}  />

        <Stats todos={todos} />

        <div className="toolbar">
          <Filters
            currentFilter={filter}
            onFilterChange={setFilter}
          />

          <label className="sort-control">
            Сортировка:

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="alphabet">
                По алфавиту (А→Я)
              </option>

              <option value="newest">
                Сначала новые
              </option>

              <option value="oldest">
                Сначала старые
              </option>
            </select>
          </label>
        </div>

        <TodoList
          todos={sortedTodos}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />

        <p className="storage-note">
          {isLoaded
            ? 'Задачи автоматически сохраняются в браузере.'
            : 'Загрузка задач...'}
        </p>

      </section>
    </main>
  );
}

export default App;
