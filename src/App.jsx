import { useState } from "react"
import "./App.css"
import TodoList from "./TodoList"

export default function App() {
  const [newItem, setNewItem] = useState("")
  const [todos, setTodos] = useState([])

  function addTodo(e) {
    e.preventDefault()

    if (newItem === "") return

    setTodos(currentTodos => [
      ...currentTodos,
      {
        id: crypto.randomUUID(),
        title: newItem,
        completed: false,
      },
    ])

    setNewItem("")
  }

  function toggleTodo(id) {
    setTodos(currentTodos =>
      currentTodos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  function deleteTodo(id) {
    setTodos(currentTodos =>
      currentTodos.filter(todo => todo.id !== id)
    )
  }

  return (
    <>
      <form onSubmit={addTodo} className="new-item-form">
        <div className="form-row">
          <label htmlFor="item">New Item</label>
          <input
            id="item"
            type="text"
            value={newItem}
            onChange={e => setNewItem(e.target.value)}
          />
        </div>

        <button className="btn">Add</button>
      </form>

      <h1 className="header">📝 My Todo List</h1>

      <TodoList
        todos={todos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />
    </>
  )
}