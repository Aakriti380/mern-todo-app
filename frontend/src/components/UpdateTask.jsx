import "../style/addTask.css";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateTask() {
  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    getTask();
  }, []);

  const getTask = async () => {
    try {
        const token = localStorage.getItem("token");
      let response = await fetch(
         `http://localhost:5000/task/${id}`,
  {
    headers: {
      authorization: token,
    },
  }
      );

      let data = await response.json();

      if (data.success) {
        setTaskData(data.task);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      let response = await fetch(
        `http://localhost:5000/update-task/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            authorization: token,
          },
          body: JSON.stringify(taskData),
        }
      );

      let data = await response.json();

      if (data.success) {
        alert("Task Updated Successfully");
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>Update Task</h1>

      <label htmlFor="title">Title</label>

      <input
        value={taskData.title}
        onChange={(event) =>
          setTaskData({
            ...taskData,
            title: event.target.value,
          })
        }
        type="text"
        id="title"
        name="title"
        placeholder="Enter task title here"
      />

      <label htmlFor="description">Description</label>

      <textarea
        value={taskData.description}
        rows={4}
        id="description"
        name="description"
        placeholder="Enter task description here"
        onChange={(event) =>
          setTaskData({
            ...taskData,
            description: event.target.value,
          })
        }
      ></textarea>

      <button
        onClick={handleUpdate}
        className="submit"
      >
        Update Task
      </button>
    </div>
  );
}