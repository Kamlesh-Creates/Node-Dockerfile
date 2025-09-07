const express=require('express');
const app=express();

PORT=process.env.PORT || 5000;
app.get('/',(req,res)=>{
    res.send("Hello from server.js this file is isolated by the container in docker");
});
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});