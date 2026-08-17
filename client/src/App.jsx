import { useEffect, useState } from "react";
import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import api from "./api";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Notes from "./pages/Notes";
import Jobs from "./pages/Jobs";
import Goals from "./pages/Goals";
import Login from "./pages/Login";
import Register from "./pages/Register";

function Layout({ children }) {
  const navigate = useNavigate();
  const logout = () => { localStorage.clear(); navigate("/login"); };
  return <div className="app">
    <aside><h2>🎓 StudentHub</h2><nav>
      <Link to="/">Dashboard</Link><Link to="/tasks">Tasks</Link><Link to="/notes">Notes</Link><Link to="/jobs">Jobs</Link><Link to="/goals">Goals</Link>
    </nav><button onClick={logout}>Logout</button></aside>
    <main>{children}</main>
  </div>
}

function Protected({ children }) {
  return localStorage.getItem("token") ? <Layout>{children}</Layout> : <Navigate to="/login"/>;
}

export default function App() {
 return <Routes>
   <Route path="/login" element={<Login/>}/>
   <Route path="/register" element={<Register/>}/>
   <Route path="/" element={<Protected><Dashboard/></Protected>}/>
   <Route path="/tasks" element={<Protected><Tasks/></Protected>}/>
   <Route path="/notes" element={<Protected><Notes/></Protected>}/>
   <Route path="/jobs" element={<Protected><Jobs/></Protected>}/>
   <Route path="/goals" element={<Protected><Goals/></Protected>}/>
 </Routes>
}
