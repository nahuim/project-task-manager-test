import { useEffect, useState } from "react";
import TaskList from "./TaskList";


const TaskForm = () => {

    const [tasks, setTasks] = useState(()=>{
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks? JSON.parse(savedTasks): []})
    const [text, setText] = useState(""); 

    useEffect(()=>{
        localStorage.setItem("tasks", JSON.stringify(tasks))
    },[tasks])

    const handelSubmit = (e) =>{
        e.preventDefault();

        if(!text.trim()) return

            setTasks( [...tasks,{id: Date.now(), text: text, toggle: false}] )

            setText("")
    }
    const handelDelete = (id) =>{
      setTasks( tasks.filter( (task) => task.id !== id) )    
        
    }

    const handelToggel =(id)=>{
        setTasks(
        tasks.map((task) => (
           task.id === id? {...task, toggle: !task.toggle}:task
        ))
    )
    }

    return (  
        <div>
        <form  className="m-10"
        onSubmit={ handelSubmit }
        >
        <input type="text"
        className="border-2 border-indigo-600 rounded-md mx-4"
        value={text}
        onChange={ (e)=>setText(e.target.value)}
        />
        <button>Add</button>

        </form>

        <TaskList tasks = {tasks} handelDelete = {handelDelete} handelToggel = {handelToggel}/>
        </div>
    );
}
 
export default TaskForm;