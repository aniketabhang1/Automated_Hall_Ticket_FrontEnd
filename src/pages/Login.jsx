import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login(){

  const nav = useNavigate();
  const [u,setU] = useState("");
  const [p,setP] = useState("");

  const login = async ()=>{

    const fd = new FormData();
    fd.append("username",u);
    fd.append("password",p);

    const res = await fetch(
      "http://localhost:8084/login",
      {
        method:"POST",
        body:fd,
        credentials:"include"
      }
    );

    const text = await res.text();

    if(text==="SUCCESS"){
      nav("/dashboard");
    }
    else{
      alert("Invalid login");
    }
  };

  return(
    <div style={{textAlign:"center"}}>
      <h2>Teacher Login</h2>

      <input 
        placeholder="Username"
        onChange={e=>setU(e.target.value)}
      /><br/>

      <input 
        type="password"
        placeholder="Password"
        onChange={e=>setP(e.target.value)}
      /><br/><br/>

      <button onClick={login}>
        Login
      </button>
    </div>
  );
}

export default Login;
