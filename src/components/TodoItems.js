import { useContext, useState } from "react";
import { TodoContext } from "../contextApi/todoContext";

export const TodoItems = ({todo})=>{
  const [isEditable, setIsEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);
  const {updateTodo,deleteTodo} = useContext(TodoContext);

  const editTodo = ()=>{
    updateTodo(todo.id,{...todo,todo:todoMsg});
    setIsEditable(false);
  }
  
    return(
        <>
          <div className="todo_list">
            <input
            style={{backgroundColor: isEditable?"blanchedalmond":"#877aea"}}
              type="text"
              value={todoMsg}
              onChange={(e)=>setTodoMsg(e.target.value)}
              readOnly={!isEditable}
            />

            <button
            className="edit_btn"
              onClick={()=>{
                if(todo.completed) return;

                if(isEditable){
                  editTodo();
                }
                else{
                  setIsEditable((prev)=>!prev);
                }
              }}
            >
              {isEditable?"save":"edit"}
            </button>

            <button 
            className="delete_btn"
              onClick={()=>deleteTodo(todo.id)}
            >
              delete
            </button>
          </div>
        </>
    )
}