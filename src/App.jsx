// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App




import { useState, useEffect, useMemo } from "react";

import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterTabs from "./components/FilterTabs";
import SearchSort from "./components/SearchSort";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(false);

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");

  // Load tasks from LocalStorage or JSON file

  const loadTasks = async () => {
    setLoading(true);
    setError(false);

    try {
      const savedTasks = localStorage.getItem("taskManagerTasks");

      if (savedTasks !== null) {
        const parsedTasks = JSON.parse(savedTasks);

        if (!Array.isArray(parsedTasks)) {
          throw new Error("Invalid saved task data");
        }

        setTasks(parsedTasks);
        setReady(true);
        setLoading(false);
        return;
      }

      const response = await fetch("/tasks.json");

      if (!response.ok) {
        throw new Error("Failed to load tasks");
      }
      const contentType = response.headers.get("content-type");

if (!contentType || !contentType.includes("application/json")) {
  const responseText = await response.text();
  console.error("Expected JSON but received:", responseText);
  throw new Error("The server returned HTML instead of JSON");
}
      const data = await response.json();
      
      if (!Array.isArray(data)) {
  throw new Error("Invalid tasks JSON format");
}
      setTasks(data);
      setReady(true);
    } catch (err) {
      console.error("Error loading tasks:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Fetch tasks when application starts

  useEffect(() => {
    loadTasks();
  }, []);

  // Save every task change to LocalStorage

  useEffect(() => {
    if (ready) {
      localStorage.setItem(
        "taskManagerTasks",
        JSON.stringify(tasks)
      );
    }
  }, [tasks, ready]);

  // Add new task

  const addTask = (newTask) => {
    const task = {
      id: Date.now(),
      ...newTask
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      task
    ]);
  };

  // Complete or uncomplete a task

  const toggleTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Edit task title

  const updateTask = (id, newTitle) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, title: newTitle }
          : task
      )
    );
  };

  // Delete task

  const deleteTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  };

  // Calculate remaining tasks

  const remaining = tasks.filter(
    (task) => !task.completed
  ).length;

  // Search, filter and sort tasks

  const displayedTasks = useMemo(() => {
    let result = [...tasks];

    // Filter tasks

    if (filter === "Active") {
      result = result.filter((task) => !task.completed);
    } else if (filter === "Completed") {
      result = result.filter((task) => task.completed);
    }

    // Search tasks by title

    result = result.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );

    // Sort tasks

    if (sortBy === "date") {
      result.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return a.dueDate.localeCompare(b.dueDate);
      });
    } else if (sortBy === "priority") {
      const priorityOrder = {
        High: 1,
        Medium: 2,
        Low: 3
      };

      result.sort(
        (a, b) =>
          priorityOrder[a.priority] - priorityOrder[b.priority]
      );
    }

    return result;
  }, [tasks, filter, search, sortBy]);

  // Loading screen

  if (loading) {
    return (
      <div className="status-screen">
        <div className="loader"></div>
        <h2>Loading your tasks...</h2>
      </div>
    );
  }

  // Error screen with retry button

  if (error) {
    return (
      <div className="status-screen">
        <h2>Unable to load tasks</h2>
        <p>Please check your connection and try again.</p>

        <button className="add-btn" onClick={loadTasks}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="app-container">

      <Header />

      <main className="main-content">

        <TaskForm addTask={addTask} />

        <section className="tasks-section">

          <div className="section-heading">
            <div>
              <h2>My Task List</h2>
              <p>Manage your daily activities</p>
            </div>
          </div>

          <SearchSort
            search={search}
            setSearch={setSearch}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          <FilterTabs
            filter={filter}
            setFilter={setFilter}
            remaining={remaining}
          />

          <TaskList
            tasks={displayedTasks}
            toggleTask={toggleTask}
            updateTask={updateTask}
            deleteTask={deleteTask}
          />

        </section>

      </main>

      <footer className="footer">
        <p>TaskFlow - Stay organized. Stay productive.</p>
      </footer>

    </div>
  );
}

export default App;