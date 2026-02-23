import Filter from "./Filter";
import TaskItem from "./TaskItem";


const TaskList = ( {tasks , handelDelete, handelToggel } ) => {
    return (  
        <div>
        <h1>All Tasks</h1>
        <ul >
            <TaskItem  
            tasks = {tasks}
            handelDelete = {handelDelete}
            handelToggel = {handelToggel}/>

        </ul>
        <Filter tasks = {tasks} />
        </div>


     );
}
 
export default TaskList;"" 