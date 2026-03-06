import Item from "../models/Item.js";

export const createItem = async(req,res)=>{

try{

const {title,description,location,type} = req.body;

const item = await Item.create({
title,
description,
location,
type,
user:req.user._id
});

res.status(201).json(item);

}catch(error){
res.status(500).json({message:error.message});
}

};

export const getItems = async(req,res)=>{

try{

const items = await Item.find().populate("user","name email");

res.status(200).json(items);

}catch(error){
res.status(500).json({message:error.message});
}

};

export const deleteItem = async(req,res)=>{

try{

const item = await Item.findById(req.params.id);

if(!item){
return res.status(404).json({message:"Item not found"});
}

if(item.user.toString() !== req.user._id.toString()){
return res.status(401).json({message:"Not authorized to delete"});
}

await item.deleteOne();

res.status(200).json({message:"Item deleted successfully"});

}catch(error){
res.status(500).json({message:error.message});
}

};