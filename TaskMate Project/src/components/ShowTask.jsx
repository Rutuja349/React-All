import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const ShowTask = ({ taskList, setTaskList, setTasks }) => {
  const handleDelete = (id) => {
    const updatedTaskList = taskList.filter((e) => e.id !== id);
    setTaskList(updatedTaskList)
  };

  const handleEdit = (id) => {
    const handleTask = taskList.find((e) => e.id === id);
    
    setTasks(handleTask)
  };

  return (
    <section className="showTask">
      <div className="head">
        <div>
          <span className="title">Todo</span>
          <span className="count">{taskList.length}</span>
        </div>
        <button className="clearAll" onClick={() => setTaskList([])}>
          Clear All
        </button>
      </div>
      <ul>
        {taskList.map((task) => {
          return (
            <li key={task.id}>
              <p>
                <span className="taskName">{task.name}</span>
                <span>{task.time}</span>
              </p>
              <FaEdit onClick={() => handleEdit(task.id)} className="edit" />
              <FaTrash
                onClick={() => handleDelete(task.id)}
                className="delete"
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default ShowTask;
