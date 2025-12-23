import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Todo = () => {
    const[todo,setTodo]=useState([]);
    const[title,setTitle]=useState("");
    const[description,setDescription]=useState("");

    const fetchTodos=async()=>{
        let res=await axios.get('http://localhost:3333/todo');
        setTodo(res.data);
    }
    useEffect(()=>{
        fetchTodos();
    },[])

    const handleSubmit=async(e)=>{
        e.preventDefault();
        const data={
            title,
            description,
        };
        let res=await axios.post('http://localhost:3333/todo',data)
        fetchTodos();
        setTitle('')
        setDescription('')
    };
    const handleDelete=async(id)=>{
        let res=await axios.delete(`http://localhost:3333/todo/${id}`);
        fetchTodos();
    }
    const handleUpdate=async(t)=>{
        const data={
            completed:!t.completed
        }
        let res=await axios.put(`http://localhost:3333/todo/${t._id}`,data);
        fetchTodos();
    }
  return (
    
    <>
        <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      <div className="todo">
        <div className="part1">
            <form onSubmit={handleSubmit}>
                <h1>Create Todo</h1>
                <input type="text" placeholder='Enter Title...' onChange={(e)=>setTitle(e.target.value)}/>
                <textarea name="" id="" placeholder='Description....' onChange={(e)=>setDescription(e.target.value)}/>
                <button><i className="fa-solid fa-file-import"></i> Add </button>
            </form>
        </div>
        <div className="part2">
            <div className="todo-container">
                {todo.map((t,i) => (
                    <div className={`item ${t.completed?"finished":''}`} key={i}>
                        {t.completed ?(
                        <>
                        <h2><strike>{t.title}</strike> </h2>
                        <p><strike>{t.description}</strike></p></>
                        ) :( 
                        <>
                        <h2>{t.title}</h2>
                        <p>{t.description}</p></>
                        )
                        
                      }
                            <div className="action">
                                <button className="com" onClick={()=>handleUpdate(t)}>
                                    <i className="fa-solid fa-check"></i>
                                </button>
                                <button className="del" onClick={()=>handleDelete(t._id)}>
                                    <i className="fa-solid fa-trash"></i>
                                </button>
                            </div>
                    </div>
                ))}
            </div>
        </div>
     </div>
    </>
  )
}

export default Todo
