import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import AddTask from "./components/AddTask";
import ShowTask from "./components/ShowTask";

const App = () => {
  const [taskList, setTaskList] = useState(JSON.parse(localStorage.getItem('taskList')) || []);
  const [tasks, setTasks] = useState({});
  
  useEffect(() => {
    localStorage.setItem("taskList", JSON.stringify(taskList));
  },[taskList]);

  return (
    <div className="mainApp">
      <Header />
      <AddTask
        taskList={taskList}
        setTaskList={setTaskList}
        tasks={tasks}
        setTasks={setTasks}
      />
      <ShowTask
        taskList={taskList}
        setTaskList={setTaskList}
        tasks={tasks}
        setTasks={setTasks}
      />
    </div>
  );
};

export default App;
