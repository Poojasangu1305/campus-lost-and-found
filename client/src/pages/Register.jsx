import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../css/Register.css";

function Register(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const handleSubmit = async (e)=>{
    e.preventDefault();

    try{

        await API.post("/auth/register",{
            name,
            email,
            password
        });

        alert("Registration Successful");

        navigate("/");

    }catch(error){
        alert("Registration Failed");
    }
}

return(

<div className="register-container">

<div className="register-box">

<h2>Register</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
placeholder="Enter Name"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>

<input
type="password"
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>

<button type="submit">Register</button>

</form>

</div>

</div>

)

}

export default Register;