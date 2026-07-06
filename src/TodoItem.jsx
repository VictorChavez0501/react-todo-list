export default function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        {todo.title}
      </label>

      <button onClick={() => deleteTodo(todo.id)}>
        Delete
      </button>
    </li>
  )
}