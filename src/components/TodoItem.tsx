import type { CSSProperties } from 'react'
import type { Todo } from "../type" // Impor tipe Todo

interface TodoItemProps {
  todo: Todo
  toggleCompleted: (todoId: number) => void
  deleteTodo: (todoId: number) => void
}

const TodoItem = ({ todo, toggleCompleted, deleteTodo }: TodoItemProps) => {
  // Definisikan function getTodoTitleStyle di sini
  const getTodoTitleStyle = (): CSSProperties => {
    return {
      textDecoration: todo.completed ? 'line-through' : 'none'
    }
  }

  return (
     <div style={styles.title}>
      <input
        type="checkbox"
        style={styles.checkbox}
        onChange={() => {
          console.log("Checkbox clicked for todo id:", todo.id);
          toggleCompleted(todo.id);
        }} // Jalankan function toggleCompleted ketika checkbox di-klik
        checked={todo.completed} // Menghubungkan nilai `completed` pada checkbox
      />
      <p style={getTodoTitleStyle()}>{todo.title}</p>
       <button style={styles.button} onClick={() => deleteTodo(todo.id)}> x </button>
    </div>
  )
}
const styles: { [key: string]: CSSProperties } = {
  title: {
    border: '2px solid #f4f4f4',
    fontSize: '24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 20px',
  },
  checkbox: {
    width: '20px',
    height: '20px',
    marginRight: '10px',
    cursor: 'pointer',
  },
  button: {
    backgroundColor: '#BB0000',
    color: '#fff',
    height: '30px',
    width: '30px',
    borderRadius: '100%',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
  },
}

export default TodoItem