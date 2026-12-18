const express = require("express")

const app = express()

app.get("/users" , (req , res)=>{
    const user = [
        {id:1 , name:"shiva"},
        {id:2 , name:"ravi"},
    ]
    res.json(user);
});
app.listen(3000,()=>{
    console.log("server running on port 3000");
    
})