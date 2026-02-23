import { useState } from "react";

const TaskItem = ( {tasks , handelDelete, handelToggel} ) => {


    return (
        <>
            {tasks.map((task) => (
                <div key={task.id} className="flex flex-row item-center justify-center">
                <input type="checkbox"
                className="mr-2"
                checked = {task.toggle}
                onChange={()=> handelToggel(task.id)}

                />  
                <li className="mt-2.5 text-lg"><span style={{textDecoration: task.toggle===true? "line-through": "none"}}>{task.text}</span></li>
                <button
                onClick={ () => handelDelete(task.id)}
                >❌</button>
                
                </div>
            ))}
        </>
    );
    
}
 
export default TaskItem;