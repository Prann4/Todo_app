import { useState, createContext, useEffect } from "react"
import type { CSSProperties } from "react"
import Todos from "./components/Todos"
import type { Todo } from "./type"
import TodoForm from "./components/TodoForm"

interface TodoContextType {
  deleteTodo: (todoId: number) => void;
  toggleCompleted: (todoId: number) => void;
}

export const TodoContext = createContext<TodoContextType>({
  deleteTodo: () => {},
  toggleCompleted: () => {},
})

function App() {
  const [todos, setTodos] = useState<Todo[]>([])

  useEffect(() => {
    getTodos()
  }, [])

  const getTodos = async () => {
    try {
      console.log("Fetching todos from backend...")
      const req = await fetch("http://localhost:5000/api/todos")
      const res: Todo[] = await req.json()
      console.log("Received todos:", res)
      if (req.ok) {
        setTodos(res)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const addTodo = async (todoTitle: string) => {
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
      }
    } catch (error) {
      console.log(error)
    }
  }

  const toggleCompleted = async (todoId: number) => {
    try {
      console.log("Toggling todo with id:", todoId)
      const isCompleted = todos.find((item) => item.id === todoId)?.completed
      console.log("Current completed status:", isCompleted)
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
      console.log("PATCH request status:", req.status)
      if (req.ok) {
        getTodos()
      }
    } catch (error) {
      console.log(error)
    }
  }

  const deleteTodo = async (todoId: number) => {
    try {
      const req = await fetch(`http://localhost:5000/api/todos/${todoId}`, {
        method: 'DELETE',
      })
      if (req.ok) {
        getTodos()
      }
    } catch (error) {
      console.log(error)
    }
  }

    return (
      <TodoContext.Provider value={{ deleteTodo, toggleCompleted }}>
        <div style={styles.container}>
          <h1 style={styles.header}>My Todo List</h1>
          {/* Teruskan function addTodo sebagai props */}
          <TodoForm addTodo={addTodo} />
          <Todos
            todos={todos}
            toggleCompleted={toggleCompleted}
            deleteTodo={deleteTodo}
          />
        </div>
      </TodoContext.Provider>
    )
  }

const styles: { [key: string]: CSSProperties } = {
  container: {
    textAlign: 'center',
    padding: '12px'
  },
  header: {
    fontSize: '36px'
  }
}

export default App