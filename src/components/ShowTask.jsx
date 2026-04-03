export default function ShowTask({taskList, setTaskList, task, setTask}) {
    function handleEdit(id){
        const selecetedTask = taskList.find((todo) => todo.id === id);
        setTask(selecetedTask);
    }
    function handleDelet (id) {
        const updatedTaskList = taskList.filter((todo) => todo.id !== id);
        setTaskList(updatedTaskList);
    }
    
    return (
        <>
            <section className="showTask">
                <div className="head">
                    <div>
                        <span className="title">ToDo</span>
                        <span className="count">{taskList.length}</span>

                    </div>
                    <button className="clearAll" onClick={()=>setTaskList([])}>
                        Clear All
                    </button>
                </div>
                <div>
                    <ul>
                        {taskList.map((todo) => (
                            <li key={todo.id}>
                                <p>
                                    <span className="name">{todo.name}</span>
                                    <span name="time">{todo.time}</span>
                                </p>
                                <i className="bi bi-pencil-square" onClick={() => handleEdit(todo.id)}></i>
                                <i className="bi bi-trash" onClick={() =>handleDelet(todo.id)}></i>
                            </li>
                        ))}

                    </ul>
                </div>
            </section>
        </>
    );
}