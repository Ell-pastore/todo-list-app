import { useState, useEffect } from "react"
import "./App.css"

function App() {

  const [task, setTask] = useState("")
  const [search, setSearch] = useState("")
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks")

  return savedTasks ? JSON.parse(savedTasks) : []
})
  const [dueTime, setDueTime] = useState("")

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  function addTask() {
    const newTask = {
      text: task,
      completed: false,
      time: new Date().toLocaleString(),
      dueTime: dueTime
    }

    setTasks([...tasks, newTask])
    setTask("")
    setDueTime("")
  }

  function deleteTask(index) {
    const newTasks = tasks.filter((_, i) => i !== index)
    setTasks(newTasks)
  }

  function toggleTask(index) {
    const updatedTasks = tasks.map((item, i) => {
      if (i === index) {
        return {
          ...item,
          completed: !item.completed
        }
      }

      return item
    })

    setTasks(updatedTasks)
  }

  const filteredTasks = tasks.filter((item) =>
    item.text.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <h1>My To-Do List</h1>
      <input
        type="text"
        placeholder="Search tasks"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <input
          type="time"
          value={dueTime}
          onChange={(e) => setDueTime(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>
      </div>

      <h2>Tasks:</h2>

      <ul>
        {filteredTasks.map((item, index) => (
          <li key={index}>

            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleTask(index)}
            />

            <div className="task-info">
              <span
                style={{
                  textDecoration: item.completed ? "line-through" : "none"
                }}
              >
                {item.text}
              </span>

              <br />

              <small>
                Created: {item.time}
              </small>

              <br />

              <small>
                Do at: {item.dueTime}
              </small>
            </div>

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>

          </li>
        ))}
      </ul>

    </div>
  )
}

export default App