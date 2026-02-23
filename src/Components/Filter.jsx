

const Filter = ({ tasks }) => {
    const activeTasks = tasks.filter((task)=> task.toggle === false)
    const completedTasks = tasks.filter((task)=> task.toggle === true)
    return (
        <div>
        <h1>Active</h1>
        <ul>
            {activeTasks.map((task) =>(
                <li key={task.id}>{task.text}</li>
            ))}
            
        </ul>
        <h1>Completed</h1>
        <ul>
            {completedTasks.map((task) =>(
                <li key={task.id}>{task.text}</li>
            ))}
            
        </ul>
        </div>
      );
}
 
export default Filter;