import type { CSSProperties } from "react"
import type { Todo } from "../type" // Impor tipe Todo
import TodoItem from "./TodoItem"

interface TodosProps {
  todos: Todo[]
  toggleCompleted: (todoId: number) => void
  deleteTodo: (todoId: number) => void
}
const Todos = ({ todos, toggleCompleted, deleteTodo }: TodosProps) => {
  return (
    <div style={styles.container}>
      {todos.map((todo) => {
        return <TodoItem key={todo.id} todo={todo} toggleCompleted={toggleCompleted} deleteTodo={deleteTodo} />
      })}
    </div>
  )
}

const styles: { [key: string]: CSSProperties } = {
  container: {
    width: '40%',
    margin: '0 auto'
  },
}

export default Todos