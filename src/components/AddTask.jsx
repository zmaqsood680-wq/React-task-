// 














// export default function AddTask({ taskList, setTaskList, task, setTask }) {
//   function handleSubmit(e) {
//     e.preventDefault();
    
//     const date = new Date();

//     const newTask = {
//       id: date.getTime(),
//       name: e.target.task.value,
//       time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
//     };
//     setTaskList([...taskList, newTask]);
//     e.target.task.value = "";
//   }

//   return (
//     <>
//       <section className="addTask">
//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             autoComplete="off"
//             name="task"
//             maxLength={25}
//             placeholder="Add Task"
//           />
//           <button type="submit">Add</button>
//         </form>
//       </section>
//     </>
//   );
// }































export default function AddTask({taskList, setTaskList ,task ,setTask }){

    function handleSubmit(e){
        e.preventDefault()

        // to control the behaviour of refresh we use e.preventDefault
if(task.id){
    const date = new Date();
    const updatedTaskList = taskList.map((todo)=> todo.id===task.id ? {id:task.id, name:task.name,time:` ${date.toLocaleTimeString()} ${date.toLocaleDateString()}`}: todo ,
    );
    setTaskList(updatedTaskList);
    setTask({});
}
else{
       const date = new Date();
        const newTask = {
            id: date.getTime(),
            name:e.target.task.value,
            time:` ${date.toLocaleTimeString()} ${date.toLocaleDateString()}`,//1st loacle gives me current time and the 2nd gives me date
        };
        setTaskList([...taskList, newTask]); 
        setTask({});

}
       // here this e target removes the value writen in input box as something is entered
    }
  return(
    <>
    <section className="addTask" onSubmit={handleSubmit}>
<form>
    <input 
    type="text"
     name="task"
    autoComplete="off"
    placeholder="add task" 
    maxLength={25} 
    value={task.name || ""} 
    onChange={(e)=> setTask({ ...task, name: e.target.value})}
    />
    <button type="submit">{task.id ? "Update":"Add"}</button>
</form>
    </section>
    
    </>
  )
}