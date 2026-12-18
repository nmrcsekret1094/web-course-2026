
const filterOptions = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'completed', label: 'Завершённые' }
];

function Filters({ currentFilter, onFilterChange }) {
  return (
    <div className="filters">
      {filterOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          className={
            currentFilter === option.value
              ? 'filter-button active'
              : 'filter-button'
          }
          onClick={() => onFilterChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default Filters;
