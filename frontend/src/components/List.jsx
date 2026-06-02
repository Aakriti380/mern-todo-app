import {useState, useEffect } from "react";
import '../style/list.css'
import { Link } from "react-router-dom";
import React from "react";

export default function List() {
  const [taskData, setTaskData] = useState([]);
  const [selectedTasks, setSelectedTasks] = useState([]);

  useEffect(() => {
    getListData();
  }, []);

  const getListData = async () => {
    
    try {
      const token = localStorage.getItem("token");
      let response = await fetch( "http://localhost:5000/tasks",
  {
    headers: {
      authorization: token,
    },
  });
      let data = await response.json();

      if (data.success) {
        setTaskData(data.tasks);
      }
    } catch (error) {
      console.log("Error fetching tasks:", error);
    }
  };

    const deleteTask = async (id) => {

         try {
          const token = localStorage.getItem("token");
    let response = await fetch(
       `http://localhost:5000/delete-task/${id}`,
  {
    method: "DELETE",
    headers: {
      authorization: token,
    },
  }
    );

    let data = await response.json();

    if (data.success) {
      console.log("Task deleted successfully");

      getListData(); // list refresh
    }

  } catch (error) {
    console.log(error);
  }

       

    };

    const handleCheckbox = (id) => {

  if (selectedTasks.includes(id)) {

    setSelectedTasks(
      selectedTasks.filter(taskId => taskId !== id)
    );

  } else {

    setSelectedTasks([
      ...selectedTasks,
      id
    ]);

  }
};

const deleteSelected = async () => {

   const token = localStorage.getItem("token");
  for (let id of selectedTasks) {
   

    await fetch(
       `http://localhost:5000/delete-task/${id}`,
  {
    method: "DELETE",
    headers: {
      authorization: token,
    },
  }
    );
  }

  getListData();

  setSelectedTasks([]);
};

 return (
  <div>
    <h1>To Do List</h1>

    {selectedTasks.length > 0 && (
      <button
        className="delete-item"
        onClick={deleteSelected}
      >
        Delete Selected ({selectedTasks.length})
      </button>
    )}

    <ul className="task-list">
      <li className="list-header">Select</li>
      <li className="list-header">S.No</li>
      <li className="list-header">Title</li>
      <li className="list-header">Description</li>
      <li className="list-header">Actions</li>

      {taskData.map((item, index) => (
        <React.Fragment key={item._id}>

          <li className="list-item">
            <input
              type="checkbox"
              checked={selectedTasks.includes(item._id)}
              onChange={() => handleCheckbox(item._id)}
            />
          </li>

          <li className="list-item">{index + 1}</li>

          <li className="list-item">{item.title}</li>

          <li className="list-item">{item.description}</li>

          <li className="list-item">
            <button
              className="delete-item"
              onClick={() => deleteTask(item._id)}
            >
              Delete
            </button>

            <Link
              to={"update/" + item._id}
              className="update-item"
            >
              Update
            </Link>
          </li>

        </React.Fragment>
      ))}
    </ul>
  </div>
);
}