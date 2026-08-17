import {useEffect,useState} from "react";import api from "../api";
export default function Goals(){const [items,setItems]=useState([]),[title,setTitle]=useState(""),[target,setTarget]=useState(100);
const load=()=>api.get("/goals").then(r=>setItems(r.data));useEffect(load,[]);
const add=async e=>{e.preventDefault();if(!title)return;await api.post("/goals",{title,target});setTitle("");load()};
const progress=async x=>{const p=Math.min(100,(x.progress||0)+10);await api.put("/goals/"+x._id,{progress:p});load()};
const del=async id=>{await api.delete("/goals/"+id);load()};
return <section><h1>Goals</h1><form className="inline" onSubmit={add}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Goal title"/><input type="number" value={target} onChange={e=>setTarget(e.target.value)} placeholder="Target"/><button>Add</button></form><div className="grid">{items.map(x=><article className="goal" key={x._id}><h3>{x.title}</h3><div className="progress"><span style={{width:`${x.progress}%`}}/></div><p>{x.progress}% complete</p><button onClick={()=>progress(x)}>+10%</button> <button onClick={()=>del(x._id)}>Delete</button></article>)}</div></section>}
