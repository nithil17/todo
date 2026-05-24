import { useState } from "react";

function ToDo(){

    const [task, setTask] = useState("");
    const [todo, setToDo] = useState([]);

    function addTodo(){
        setToDo([...todo, task]);
        setTask("");
    }
    return(
        <div>
        <h1>ToDo</h1>
        <input 
        type="text" 
        value={task}
        onChange={(e)=>{
            setTask(e.target.value);
        }}
        />

        <button
        onClick={addTodo}
        >Add Task</button>

        <ol>
            {
                todo.map((tod, index)=>{
                    return(
                        <li key={index}>
                        {tod}
                        </li>
                    )
                   
                })
            }
        </ol>


        </div>
    );

}

export default ToDo;