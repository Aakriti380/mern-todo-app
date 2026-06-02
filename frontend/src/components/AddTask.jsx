import '../style/addTask.css'
import { useState } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';

export default function AddTask() {
    
    const[taskData,setTaskData]=useState( {
        title: "",
       description: "",
    });

    const navigate=useNavigate();
    const handleAddTask=async (event)=>{
        event.preventDefault();
        
        try{
            const token = localStorage.getItem("token");
           const response=await axios.post("http://localhost:5000/add-task",taskData, {
    headers: {
      authorization: token,
    },
  })
              console.log(response.data);
              navigate('/'); // Navigate back to the task list after adding a task
        }catch(error){
            console.error("Error adding task:", error.message);
        }
    }


    return(
        <div className="container">
            <h1>Add Task</h1>
            
                <label htmlFor="title">Title</label>
                <input onChange={(event)=>setTaskData({...taskData,title:event.target.value})} type="text" id="title" name="title" placeholder="Enter task title here" />
                <label htmlFor="description">Description</label>
                <textarea rows={4} id="description" name="description" placeholder="Enter task description here"  onChange={(event) =>
    setTaskData({
      ...taskData,
      description: event.target.value,
    })
  }></textarea>
                <button onClick ={handleAddTask} className="submit">Add Task</button>
           
        </div>
    )

}