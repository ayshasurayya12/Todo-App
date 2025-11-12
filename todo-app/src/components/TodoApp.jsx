import {useState} from 'react'

const TodoApp = () => {
    const [task, setTask] = useState("")
    const [todos, setTodos] = useState([])

    const addTask = ()=>{
        if(task.trim()==="") return;
        setTodos([...todos,task]);
        setTask("");
    };

    const deleteTask = (index)=>{
        const newTodos = todos.filter((_,i)=> i !== index);
        setTodos(newTodos);
    };

  return (
    <div style={{textAlign:'center',marginTop:'50px'}}>
        <h2>To-Do List...</h2>
        <input
        type='text'
        placeholder='Enter a task'
        value={task}
        onChange={(e)=>{setTask(e.target.value)}}

        />
        <button onClick={addTask} type="button" class="btn btn-outline-success btn-sm">Add Task</button>

        <ul style={{listStyle:"none",padding:0}}>
            {todos.length === 0 ?(
                <p>No tasks added.</p>
            ):(
                todos.map((item,index)=>(
                    <li key={index}>
                        {item} {" "}
                        <button onClick={()=>deleteTask(index)} type="button" class="btn btn-outline-success btn-sm">Delete Task</button>
                    </li>

                ))

            )
                
            }
        </ul>
 
    </div>
  )
}

export default TodoApp
