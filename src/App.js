import { useEffect, useState } from "react";
import { TodoForm } from "./components/TodoForm";
import { TodoItems } from "./components/TodoItems";
import { TodoContext } from "./contextApi/todoContext";
import "./index.css";

 const App =()=>{
  const [todos, setTodos] = useState([]);
  

 const  addTodo= (todo)=>{
    setTodos((prev)=>[{id:Date.now(), ...todo},...prev]);
  }

  const updateTodo = (id,todo)=>{
    setTodos((prev => prev.map((prevTodo)=>( prevTodo.id === id ? todo : prevTodo))));
  }

  const deleteTodo = (id)=>{
    setTodos((prev)=> prev.filter((prevTodo)=>prevTodo.id!== id));
  }

 

  useEffect(()=>{
    const todos = JSON.parse(localStorage.getItem("todosLocal"))
    if(todos && todos.length>0){
      setTodos(todos);
    }
  },[])

   useEffect(()=>{
    localStorage.setItem("todosLocal",JSON.stringify(todos));
  },[todos]);


  

  return(
    <div className="todo_content">
    <TodoContext.Provider value={{todos,addTodo, deleteTodo, updateTodo}}>
      <TodoForm/>
      
      <ul className="todo_items">
        {
          todos.map((todo)=>(
            <li key={todo.id}>
              <TodoItems todo={todo}/>
            </li>
          ))
        }
      </ul>
      </TodoContext.Provider>
    </div>
  )
}

export default App;