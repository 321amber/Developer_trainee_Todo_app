import { useContext, useState } from "react"
import { TodoContext } from "../contextApi/todoContext";


export const TodoForm = ()=>{
    const [todo,setTodo] = useState("");
    const {addTodo} = useContext(TodoContext);

    const add = (e)=>{
        e.preventDefault();
         if(!todo) return;
         console.log(todo);
         
         addTodo({todo});
         setTodo("");
    }
    return(
        <>
        <div className="todos">
        <h1 className="heading">My Todo List</h1>
        <div className="form_container">
            <form onSubmit={add}>
                <textarea 
                    className="input"
                    value={todo}
                    onChange={(e)=>setTodo(e.target.value)}
                    placeholder="Add todos here..."
                />
                <button type="submit">Add</button>
            </form>
        </div>
        </div>
        </>
    )
}