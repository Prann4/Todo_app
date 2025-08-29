import { createContext } from "react"

interface TodoContextType {
  deleteTodo: (todoId: number) => void;
  toggleCompleted: (todoId: number) => void;
}

export const TodoContext = createContext<TodoContextType>({
  deleteTodo: () => {},
  toggleCompleted: () => {},
})
