import { useState , useEffect} from "react";

function ToDoItem({
    tod,
    index,
    deleteToDo,
    toggleToDo,
    editToDo
}){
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
      
        );        
}

export default ToDoItem;