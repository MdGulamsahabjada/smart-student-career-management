import { useEffect,useState } from "react"; import api from "../api";
export default function Tasks(){const [items,setItems]=useState([]),[title,setTitle]=useState(""),[subject,setSubject]=useState("");
const load=()=>api.get("/tasks").then(r=>setItems(r.data)); useEffect(load,[]);
const add=async e=>{e.preventDefault();if(!title.trim())return;await api.post("/tasks",{title,subject});setTitle("");setSubject("");load()};
const toggle=async x=>{await api.put("/tasks/"+x._id,{completed:!x.completed});load()};
const del=async id=>{await api.delete("/tasks/"+id);load()};
return <section><h1>Study Tasks</h1><form className="inline" onSubmit={add}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task title"/><input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="Subject"/><button>Add</button></form><div className="list">{items.map(x=><div className={"item "+(x.completed?"done":"")} key={x._id}><div><input type="checkbox" checked={x.completed} onChange={()=>toggle(x)}/> <b>{x.title}</b><small>{x.subject}</small></div><button onClick={()=>del(x._id)}>Delete</button></div>)}</div></section>}
