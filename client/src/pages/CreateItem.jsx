import { useState } from "react";
import API from "../services/api";
import "../css/CreateItem.css";

function CreateItem(){

const [title,setTitle] = useState("");
const [description,setDescription] = useState("");
const [location,setLocation] = useState("");
const [type,setType] = useState("lost");

const handleSubmit = async(e)=>{

e.preventDefault();

try{

await API.post("/items",
{
title,
description,
location,
type
},
{
headers:{
Authorization:`Bearer ${localStorage.getItem("token")}`
}
}
);

alert("Item Created");

}catch(error){
console.log(error);
}

};

return(

<div className="create-container">

<div className="create-box">

<h2>Create Lost / Found Item</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
placeholder="Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
required
/>

<br/>

<input
type="text"
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
required
/>

<br/>

<input
type="text"
placeholder="Location"
value={location}
onChange={(e)=>setLocation(e.target.value)}
required
/>

<br/>

<select value={type} onChange={(e)=>setType(e.target.value)}>

<option value="lost">Lost</option>
<option value="found">Found</option>

</select>

<br/>

<button type="submit">Submit</button>

</form>

</div>

</div>

);

}

export default CreateItem;