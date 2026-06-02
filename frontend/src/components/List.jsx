import { useState, useEffect } from "react";

export default function List() {
  const [taskData, setTaskData] = useState([]);

  useEffect(() => {
    getListData();
  }, []);

  const getListData = async () => {
    try {
      let response = await fetch("http://localhost:5000/tasks");
      let data = await response.json();

      if (data.success) {
        setTaskData(data.tasks);
      }
    } catch (error) {
      console.log("Error fetching tasks:", error);
    }
  };

  return (
    <div>
      <h1>To Do List</h1>

      <ul className="task-list">
        <li className="list-header">S.No</li>
        <li className="list-header">Title</li>
        <li className="list-header">Description</li>

        {taskData.map((item, index) => (
          <div key={item._id || index}>
            <li className="list-item">{index + 1}</li>
            <li className="list-item">{item.title}</li>
            <li className="list-item">{item.description}</li>
          </div>
        ))}
      </ul>
    </div>
  );
}