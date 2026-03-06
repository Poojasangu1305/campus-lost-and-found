import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({

title:{
type:String,
required:true
},

description:{
type:String,
required:true
},

location:{
type:String,
required:true
},

type:{
type:String,
enum:["lost","found"],
required:true
},

available:{
type:Boolean,
default:true
},

availableTime:{
type:String
},

user:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
}

},{timestamps:true});

const Item = mongoose.model("Item",itemSchema);

export default Item;