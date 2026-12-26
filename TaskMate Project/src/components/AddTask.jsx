import React from "react";

const AddTask = ({ taskList, setTaskList, tasks, setTasks }) => {
  const handleSubmit = (e) => {
    e.preventDefault();

    if (tasks.id) {
        let date = new Date();
        let updatedTaskList = taskList.map((e) => {
            return tasks.id == e.id ? {id: tasks.id, name: tasks.name, time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`} : e
        })
        setTaskList(updatedTaskList)
        setTasks({})
    } else {
      let date = new Date();

      let newTask = {
        id: date.getTime(),
        name: e.target.task.value,
        time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`,
      };
      setTaskList([...taskList, newTask]);
      setTasks({}); // Clear input after adding
    }
  };

  return (
    <section className="addTask">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="task"
          autoComplete="off"
          value={tasks.name || ""}
          onChange={(e) => {
            setTasks({...tasks, name: e.target.value});
          }}
          placeholder="Add Task"
        />
        <button>{tasks.id ? "Update" : "Add Task"}</button>
      </form>
    </section>
  );
};

export default AddTask;
