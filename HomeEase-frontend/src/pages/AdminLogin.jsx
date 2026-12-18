import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn, backendEnabled } from "../services/auth";

export default function AdminLogin(){
  const navigate=useNavigate();
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const submit=async(event)=>{event.preventDefault();setError("");try{if(backendEnabled)await signIn("ADMIN",email,password);navigate("/admin/dashboard");}catch(loginError){setError(loginError.message||"Unable to sign in.");}};
  return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"#f5f8f3",fontFamily:"Manrope, sans-serif",padding:20}}><form onSubmit={submit} style={{width:"min(100%,420px)",padding:32,borderRadius:18,background:"white",boxShadow:"0 18px 60px #243b2b18"}}><a href="/" style={{color:"#3d7654",fontWeight:800,textDecoration:"none"}}>HomeEase</a><h1 style={{margin:"20px 0 8px",color:"#263a2d"}}>Admin sign in</h1><p style={{color:"#718076",fontSize:14}}>Sign in to review professional applications and manage services.</p><label style={{display:"grid",gap:7,marginTop:20,fontSize:13}}>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} style={{padding:12,border:"1px solid #dce5db",borderRadius:9}}/></label><label style={{display:"grid",gap:7,marginTop:14,fontSize:13}}>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} style={{padding:12,border:"1px solid #dce5db",borderRadius:9}}/></label>{error&&<p role="alert" style={{color:"#ad4134",fontSize:13}}>{error}</p>}<button style={{width:"100%",marginTop:20,padding:13,border:0,borderRadius:9,background:"#3d7654",color:"white",fontWeight:700,cursor:"pointer"}}>Sign in</button><p style={{fontSize:12,color:"#839086",marginTop:18}}>The admin account is created when you start the backend. Use the credentials in its README.</p></form></main>;
}
