
function Stats({ todos }) {
  const remaining = todos.filter(
    (todo) => !todo.completed
  ).length;

  const completed = todos.filter(
    (todo) => todo.completed
  ).length;

  return (
    <div className="stats">
      <span>
        Осталось: <strong>{remaining}</strong>
      </span>

      <span>
        Выполнено: <strong>{completed}</strong>
      </span>
    </div>
  );
}

export default Stats;
