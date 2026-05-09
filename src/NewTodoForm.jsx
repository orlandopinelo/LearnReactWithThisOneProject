import { useState } from "react"

export function NewTodoForm({onSubmit}){
const [newItem, setNewItem]=useState("")//array has new item and function to add new item

function handleSubmit(e){
         e.preventDefault()
    // setTodos(currentTodos => {
    // return[
    //   ... currentTodos,
    //   {id: crypto.randomUUID(),title: newItem,  completed: false },
    //   ]
    // })
    if(newItem === "") return

    onSubmit(newItem)
    setNewItem("")
}
    
   return(

    <form onSubmit={handleSubmit} className="new-item-form">
       <div className="form-row">
         <label htmlFor="item">New Item</label>
           <input value={newItem} onChange={e => setNewItem(e.target.value)} type="text" id="item"/>  
      </div>
      <button className="btn">Add</button>

  </form>
    )
} 