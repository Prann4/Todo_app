import { useState, useEffect } from "react"
import Todos from "./components/Todos"
import type { Todo } from "./type"
import TodoForm from "./components/TodoForm"
import { TodoContext } from "./context/TodoContext"

type FilterType = 'all' | 'active' | 'completed'

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<FilterType>('all')

  useEffect(() => {
    getTodos()
  }, [])

  const getTodos = async () => {
    setLoading(true)
    setError(null)
    try {
      const req = await fetch("http://localhost:5000/api/todos")
      const res: Todo[] = await req.json()
      if (req.ok) {
        setTodos(res)
      } else {
        setError('Failed to fetch todos')
      }
    } catch {
      setError('Failed to fetch todos')
    } finally {
      setLoading(false)
    }
  }

  const addTodo = async (todoTitle: string) => {
    setLoading(true)
    setError(null)
    try {
      const body = { 
        title: todoTitle
      }
      const req = await fetch("http://localhost:5000/api/todos", {
        method: 'POST',
        body: JSON.stringify(body),
        headers: {
          'Content-Type': 'application/json'
        },
      })
      if (req.ok) {
        getTodos()
      } else {
        setError('Failed to add todo')
      }
    } catch {
      setError('Failed to add todo')
    } finally {
      setLoading(false)
    }
  }

  const toggleCompleted = async (todoId: number) => {
    setLoading(true)
    setError(null)
    try {
      const isCompleted = todos.find((item) => item.id === todoId)?.completed
      const body = { 
        completed: !isCompleted 
      }
      const req = await fetch(`http://localhost:5000/api/todos/${todoId}`, {
        method: 'PUT',
        body: JSON.stringify(body),
        headers: {
          'Content-Type': 'application/json'
        },
      })
      if (req.ok) {
        getTodos()
      } else {
        setError('Failed to update todo')
      }
    } catch {
      setError('Failed to update todo')
    } finally {
      setLoading(false)
    }
  }

  const deleteTodo = async (todoId: number) => {
    setLoading(true)
    setError(null)
    try {
      const req = await fetch(`http://localhost:5000/api/todos/${todoId}`, {
        method: 'DELETE',
      })
      if (req.ok) {
        getTodos()
      } else {
        setError('Failed to delete todo')
      }
    } catch {
      setError('Failed to delete todo')
    } finally {
      setLoading(false)
    }
  }

  const clearCompleted = async () => {
    setLoading(true)
    setError(null)
    try {
      const completedTodos = todos.filter(todo => todo.completed)
      await Promise.all(completedTodos.map(todo => 
        fetch(`http://localhost:5000/api/todos/${todo.id}`, { method: 'DELETE' })
      ))
      getTodos()
    } catch {
      setError('Failed to clear completed todos')
    } finally {
      setLoading(false)
    }
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <TodoContext.Provider value={{ deleteTodo, toggleCompleted }}>
      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">My Todo List</h1>
          <p className="app-subtitle">Manage your tasks efficiently</p>
        </header>
        {error && <div className="error-message">{error}</div>}
        <TodoForm addTodo={addTodo} loading={loading} />
        <div className="todo-stats">
          <div className="stat-item">
            <span className="stat-number">{todos.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{todos.filter(t => !t.completed).length}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{todos.filter(t => t.completed).length}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>
        <div className="todo-filters">
          <button className={`filter-button ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
          <button className={`filter-button ${filter === 'active' ? 'active' : ''}`} onClick={() => setFilter('active')}>Active</button>
          <button className={`filter-button ${filter === 'completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}>Completed</button>
        </div>
        {loading ? (
          <div className="loading">
            <div className="loading-spinner"></div>
            Loading...
          </div>
        ) : filteredTodos.length > 0 ? (
          <Todos
            todos={filteredTodos}
            toggleCompleted={toggleCompleted}
            deleteTodo={deleteTodo}
          />
        ) : (
          <div className="empty-state">
            <div className="empty-icon" aria-hidden="true">📝</div>
            <div className="empty-text">No todos found</div>
          </div>
        )}
        <div className="clear-completed">
          <button className="clear-button" onClick={clearCompleted} disabled={todos.filter(t => t.completed).length === 0}>
            Clear Completed
          </button>
        </div>
      </div>
    </TodoContext.Provider>
  )
}

export default App
