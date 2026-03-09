import { useState } from "react";
import API from "../../api";
import { useNavigate, Link } from "react-router-dom";

function Login(){

 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const navigate = useNavigate();

 const handleSubmit = async(e)=>{
  e.preventDefault();

  const res = await API.post("/auth/login",{
    email,
    password
  });

  localStorage.setItem("token",res.data.token);

  navigate("/dashboard");
 }

 return(

  <div>

   <h2>Login</h2>

   <form onSubmit={handleSubmit}>

    <input
     type="email"
     placeholder="Email"
     onChange={(e)=>setEmail(e.target.value)}
    />

    <input
     type="password"
     placeholder="Password"
     onChange={(e)=>setPassword(e.target.value)}
    />

    <button type="submit">Login</button>

   </form>

   <p>
    Don't have an account? <Link to="/register">Register</Link>
   </p>

  </div>

 )

}

export default Login;