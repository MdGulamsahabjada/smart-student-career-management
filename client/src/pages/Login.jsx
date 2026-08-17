import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Login(){
 const [form,setForm]=useState({email:"",password:""}), [error,setError]=useState("");
 const nav=useNavigate();
 const submit=async e=>{e.preventDefault();try{const r=await api.post("/auth/login",form);localStorage.setItem("token",r.data.token);localStorage.setItem("user",JSON.stringify(r.data.user));nav("/")}catch(e){setError(e.response?.data?.message||"Login failed")}};
 return <div className="auth"><form onSubmit={submit}><h1>Welcome Back</h1>{error&&<p className="error">{error}</p>}<input placeholder="Email" type="email" onChange={e=>setForm({...form,email:e.target.value})}/><input placeholder="Password" type="password" onChange={e=>setForm({...form,password:e.target.value})}/><button>Login</button><p>New user? <Link to="/register">Create account</Link></p></form></div>
}
