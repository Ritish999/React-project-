import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function handelChange(e) {
    setTask(e.target.value);
  }
  function Add() {
    console.log(task);
    setTasks([
      ...tasks,
      {
        text: task,
        completed: false,
      },
    ]);
    setTask(""); // this code le chai add garesi input tag khali pardinxa
  }

  function deleteList(index) {
    setTasks(tasks.filter((item, i) => i !== index));
  }
  function checkedOrNot(index) {
    setTasks(
      tasks.map((item, i) => {
        if (i === index) {
          return {
            ...item,
            completed: !item.completed,
          };
        } else {
          return item;
        }
      }),
    );
  }

  return (
    <>
      <h2>Todo list</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          Add();
        }}
      >
        <input
          type="text"
          placeholder="Enter your task her "
          value={task}
          required
          onChange={handelChange}
        />
        <br />
        <br />

        <button type="submit"> Add task</button>
        {tasks.map((list, index) => (
          <div>
            <input type="checkbox" onChange={() => checkedOrNot(index)} />
            {/* <label>{list.text}</label> */}
            <label
              style={{
                textDecoration: list.completed ? "line-through" : "none",
              }}
            >
              {list.text}
            </label>
            <div key={index}>
              <button onClick={() => deleteList(index)}>Delete</button>
            </div>
          </div>
        ))}
      </form>
    </>
  );
}

export default App;
