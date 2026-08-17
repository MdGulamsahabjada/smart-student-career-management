import {useEffect,useState} from "react";import api from "../api";
export default function Notes(){const [items,setItems]=useState([]),[title,setTitle]=useState(""),[content,setContent]=useState("");
const load=()=>api.get("/notes").then(r=>setItems(r.data));useEffect(load,[]);
const add=async e=>{e.preventDefault();if(!title)return;await api.post("/notes",{title,content});setTitle("");setContent("");load()};
const del=async id=>{await api.delete("/notes/"+id);load()};
return <section><h1>Notes</h1><form onSubmit={add}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Note title"/><textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="Write your note..."/><button>Add Note</button></form><div className="grid">{items.map(x=><article className="note" key={x._id}><h3>{x.title}</h3><p>{x.content}</p><button onClick={()=>del(x._id)}>Delete</button></article>)}</div></section>}
