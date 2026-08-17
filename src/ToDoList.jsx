import { useState } from "react";


const ToDoList = () => {
    const [tasks, setTasks] = useState(['Read a Book', 'Buy groceries','Sleep'])
    const addTask= () => {
        setTasks([...tasks, 'New task'])
    }
 
  return (
    <div>
      <ul>
        {tasks.map( (task, index)=>{
            <li>key={index}{task}</li>
        })}
      </ul>
      <p>{tasks}</p>
      <button onClick={addTask}>Add Task</button>
    </div>
  )
}

export default ToDoList
