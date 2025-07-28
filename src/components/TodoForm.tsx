import { useState } from "react" // Lakukan import
import type { CSSProperties, FormEvent, ChangeEvent } from "react"

const TodoForm = ({ addTodo }: { addTodo: (title: string) => void }) => {
  const [title, setTitle] = useState('') // Definisikan state "title"

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    addTodo(title)
    setTitle('') // Reset input setelah menambahkan todo
  }

  // Definisikan function "handleChangeTitle"
  const handleChangeTitle = (event: ChangeEvent<HTMLInputElement>): void => {
    setTitle(event.target.value) // mengubah nilai input `title`

    // Periksa apakah function "handleChangeTitle" berfungsi
    console.log(event.target.value)
  }

  return (
    <div style={styles.container}>
      <form onSubmit={(event) => {handleSubmit(event)}}>
        <input
          type="text"
          placeholder="Add your Todo"
          style={styles.formInput}
          onChange={(event) => handleChangeTitle(event)} // Tambahkan event handler "onChange"
          value={title} // Atur nilai dari input sesuai dengan state "title"
        />
        <button style={styles.button} type="submit">Add Todo</button>
      </form>
    </div>
  )
}

const styles: { [key: string]: CSSProperties } = {
  container: {
    marginBottom: '32px',
  },
  formInput: {
    height: '66px',
    width: '40%',
    fontSize: '16px',
    padding: '0 16px',
  },
  button: {
    height: '72px',
    fontSize: '16px',
  },
}

export default TodoForm