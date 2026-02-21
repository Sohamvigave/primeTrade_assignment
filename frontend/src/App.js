import React, { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [isLogin, setIsLogin] = useState(false);

  const [tasks, setTasks] = useState([]);

  const [taskTitle, setTaskTitle] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔐 Register
  const handleRegister = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );
      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  // 🔐 Login
  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: form.email,
          password: form.password,
        }
      );

      // ✅ Store token
      localStorage.setItem("token", res.data.token);

      alert("Login successful");
      await fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleCreateTask = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/tasks",
        { title: taskTitle },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTaskTitle(""); // clear input
      fetchTasks(); // refresh list
    } catch (err) {
      console.log(err);
    }
  };
  

  return (
    <div style={{ padding: "20px" }}>
      <h2>{isLogin ? "Login" : "Register"}</h2>

      {!isLogin && (
        <>
          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />
          <br /><br />
        </>
      )}

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />
      <br /><br />

      <button onClick={isLogin ? handleLogin : handleRegister}>
        {isLogin ? "Login" : "Register"}
      </button>

      <br /><br />

      <button onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Go to Register" : "Go to Login"}
      </button>

      <h3>Create Task</h3>

      <input
        type="text"
        placeholder="Enter task"
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
      />
      <br /><br />

      <button onClick={handleCreateTask}>Add Task</button>

      <h3>Tasks</h3>

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.title} - {task.completed ? "Done" : "Pending"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;