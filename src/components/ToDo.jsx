import { useState } from "react";

function ToDo(){

    const [task, setTask] = useState("");
    const [todo, setToDo] = useState([]);

    function addTodo(){

        if(task.trim() === ""){
            return;
        }
        setToDo([...todo, {
            text: task,
            completed: false
        }]);
        setTask("");
    }

    function deleteToDo(indexToDelete){
        const updatedToDo = todo.filter((lst,index)=>{
            return index !== indexToDelete;
        })

        setToDo(updatedToDo);
    }

    function toggleToDo(indexToToggle){
        const updateToggle = todo.map((tod, index)=>{
            if(index === indexToToggle){
                return {...tod, 
                    completed: !tod.completed }
            };
            return tod;
        });

        setToDo(updateToggle);
    }

    function editToDo(indexToEdit){
        const newTask = prompt("Edit Task");
        if(newTask===""){
            return;
        }

        const editTask = todo.map((tod, index)=>{
            if(index === indexToEdit){
                return{...tod, 
                    text: newTask

                };
            }

            return tod;
        })

        setToDo(editTask);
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
                        <li key={index}
                        
                        style={{textDecoration:tod.completed ? "line-through": "none"}}>
                        {tod.text}
                         <button
                            onClick={()=>{
                                deleteToDo(index);
                            }}
                            
                        >Remove</button>
                          <button
                            onClick={()=>{
                                toggleToDo(index);
                            }}
                            
                            
                        >Completed</button>
                        <button
                            onClick={()=>{
                                editToDo(index);
                            }}
                            
                            
                        >Edit</button>
                        </li>    
                        )              
                })
            }
        </ol>
       


        </div>
    );

}

export default ToDo;