import { createContext } from "react";

export const TodoContext = createContext({
    todos:[
        {
        id:1,
        message:"new todo",
    }
    ],
    addTodo: (todo)=>{},
    deleteTodo: (id)=>{},
    updateTodo: (id,todo) =>{},
});


