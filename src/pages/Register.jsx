import { useState } from "react";
import API from "../../api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Register(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async(e)=>{
    e.preventDefault();

    await API.post("/auth/register",{
      name,
      email,
      password
    });

    navigate("/");
  }

  return(

    <div>

      <h2>Register</h2>

      <form onSubmit={handleSubmit}>

        <input
        placeholder="Name"
        onChange={(e)=>setName(e.target.value)}
        />

        <input
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
        />

        <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
        />

        <button type="submit">Register</button>
        <p>
 Already have an account? <Link to="/">Login</Link>
</p>

      </form>

    </div>

  )
}

export default Register;