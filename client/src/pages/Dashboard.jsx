import { useEffect, useState } from "react";
import api from "../api";
import { PieChart,Pie,Cell,Tooltip,ResponsiveContainer } from "recharts";

export default function Dashboard(){
 const [data,setData]=useState({tasks:[],jobs:[],goals:[]});
 useEffect(()=>{Promise.all([api.get("/tasks"),api.get("/jobs"),api.get("/goals")]).then(([t,j,g])=>setData({tasks:t.data,jobs:j.data,goals:g.data}));},[]);
 const done=data.tasks.filter(x=>x.completed).length;
 const chart=[{name:"Completed",value:done},{name:"Pending",value:Math.max(data.tasks.length-done,0)}];
 const user=JSON.parse(localStorage.getItem("user")||"{}");
 return <section><h1>Dashboard</h1><p>Welcome, <b>{user.name}</b> 👋</p><div className="cards"><div className="card"><span>Total Tasks</span><strong>{data.tasks.length}</strong></div><div className="card"><span>Completed</span><strong>{done}</strong></div><div className="card"><span>Job Applications</span><strong>{data.jobs.length}</strong></div><div className="card"><span>Goals</span><strong>{data.goals.length}</strong></div></div><div className="panel"><h2>Task Progress</h2><div className="chart"><ResponsiveContainer><PieChart><Pie data={chart} dataKey="value" nameKey="name" outerRadius={100} label>{chart.map((_,i)=><Cell key={i}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div></div></section>
}
