import ToDoItem from "./ToDoItem";

function ToDoList({
    todo,
    deleteToDo,
    toggleToDo,
    editToDo
}
){
    return(

        <ol>
         {
             todo.map((tod, index)=>(
                    <ToDoItem 
                    key={index}
                    tod={tod}
                    index={index}
                    deleteToDo={deleteToDo}
                    toggleToDo={toggleToDo}
                    editToDo={editToDo}
                    />
                ))
         }

        </ol>

    );

}

export default ToDoList;