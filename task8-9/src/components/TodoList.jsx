
import TodoItem from './TodoItem';
import Empty from './Empty';

function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return (<Empty  />

    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;
