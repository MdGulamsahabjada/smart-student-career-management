import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Register(){
 const [form,setForm]=useState({name:"",email:"",password:"",course:"BCA",semester:"6"}), [error,setError]=useState("");
 const nav=useNavigate();
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();try{const r=await api.post("/auth/register",form);localStorage.setItem("token",r.data.token);localStorage.setItem("user",JSON.stringify(r.data.user));nav("/")}catch(e){setError(e.response?.data?.message||"Registration failed")}};
 return <div className="auth"><form onSubmit={submit}><h1>Create Account</h1>{error&&<p className="error">{error}</p>}<input name="name" placeholder="Full name" onChange={change}/><input name="email" type="email" placeholder="Email" onChange={change}/><input name="password" type="password" placeholder="Password" onChange={change}/><input name="course" placeholder="Course" value={form.course} onChange={change}/><input name="semester" placeholder="Semester" value={form.semester} onChange={change}/><button>Register</button><p>Already have an account? <Link to="/login">Login</Link></p></form></div>
}
