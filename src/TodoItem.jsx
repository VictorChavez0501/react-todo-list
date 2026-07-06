export default function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />

        <span
          style={{
            textDecoration: todo.completed ? "line-through" : "none",
            opacity: todo.completed ? 0.6 : 1,
          }}
        >
          {todo.title}
        </span>
      </label>

      <button onClick={() => deleteTodo(todo.id)}>
        Delete
      </button>
    </li>
  )
}