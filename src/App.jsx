import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TaskForm from './Components/TaskForm'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='m-25'>My ToDo List</h1>
      <TaskForm />
    </>
  )
}

export default App
