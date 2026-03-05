const express=require('express');
const fs=require('fs');
const app=express();
const PORT=3000;

app.get('/',(req,res)=>res.json({message:"welcome to express server"}));
app.get('/data',(req,res)=>res.json({message:"this is the another endpoint"}))

app.listen(PORT,()=>console.log(`Server is running on port ${PORT}`));