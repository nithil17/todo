import { useState , useEffect} from "react";

function ToDo(){

    const [task, setTask] = useState("");
        
   
    const [todo, setToDo] = useState(()=>{
        const savedToDos = localStorage.getItem("todos");
        return savedToDos ? JSON.parse(savedToDos): [];
    });

    const [filters, setFilter] = useState("all");

    const filterTodos = todo.filter((tod)=>{
        if(filters === "completed"){
            return tod.completed;
        }

         if(filters === "pending"){
            return !tod.completed;
        }

        return true;
    });

    


    useEffect(()=>{
        localStorage.setItem("todos",JSON.stringify(todo));
    },[todo])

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
        <br />
        <br />

        <button
        onClick={()=>{
            setFilter("all");
        }} >All</button>
        <button
         onClick={()=>{
            setFilter("completed");
        }}>Completed</button>
        <button
         onClick={()=>{
            setFilter("pending");
        }}>Pending</button>
        <br />

        <ol>
            {
                filterTodos.map((tod, index)=>{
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