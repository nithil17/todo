import { useState, useEffect } from 'react'
import './App.css'
import ToDoList from './components/ToDoList'
import Header from './components/Header'
import LightMode from './components/LightMode';

function App() {

    const [filter, setFilter] = useState("all");

    const [task, setTask] = useState("");
    const [darkMode, setDarkMode]= useState(true)

    const [todo, setToDo] = useState(() => {

        const savedToDos =
        localStorage.getItem("todos");

        return savedToDos
        ? JSON.parse(savedToDos)
        : [];
    });

    const filteredTodos = todo.filter((tod)=>{

        if(filter === "completed"){
            return tod.completed;
        }

        if(filter === "pending"){
            return !tod.completed;
        }

        return true;
    });

    useEffect(()=>{

          localStorage.setItem(
              "todos",
              JSON.stringify(todo)
          );

      }, [todo]);

    function addTodo(){

        if(task.trim() === ""){
            return;
        }

        setToDo([
            ...todo,
            {
                text: task,
                completed: false
            }
        ]);

        setTask("");
    }

    function deleteToDo(indexToDelete){

        const updatedToDo =
        todo.filter((lst,index)=>{

            return index !== indexToDelete;
        });

        setToDo(updatedToDo);
    }

    function toggleToDo(indexToToggle){

        const updateToggle =
        todo.map((tod, index)=>{

            if(index === indexToToggle){

                return{
                    ...tod,
                    completed: !tod.completed
                };
            }

            return tod;
        });

        setToDo(updateToggle);
    }

    function editToDo(indexToEdit){

        const newTask =
        prompt("Edit Task");

        if(!newTask){
            return;
        }

        const editTask =
        todo.map((tod, index)=>{

            if(index === indexToEdit){

                return{
                    ...tod,
                    text: newTask
                };
            }

            return tod;
        });

        setToDo(editTask);
    }

  

  return (

  <div className={`container ${darkMode ? "dark" : "light"}`}>

    <div className="todo-card">

      <header className="head">

        <Header />

        <LightMode
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

      </header>

      <div className="input">

        <input
          type="text"
          value={task}
          placeholder="Add a new task..."
          onChange={(e)=>{
            setTask(e.target.value);
          }}
        />

        <button onClick={addTodo}>
          Add Task
        </button>

      </div>

      <div className="filters">

        <button
          className={filter === "all" ? "active" : ""}
          onClick={()=>{
            setFilter("all");
          }}
        >
          All
        </button>

        <button
          className={filter === "completed" ? "active" : ""}
          onClick={()=>{
            setFilter("completed");
          }}
        >
          Completed
        </button>

        <button
          className={filter === "pending" ? "active" : ""}
          onClick={()=>{
            setFilter("pending");
          }}
        >
          Pending
        </button>

      </div>

      <ToDoList
        todo={filteredTodos}
        deleteToDo={deleteToDo}
        toggleToDo={toggleToDo}
        editToDo={editToDo}
      />

    </div>

  </div>
)
}

export default App;
