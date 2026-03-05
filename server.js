const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

let users = []

let courses = [

{
id:1,
title:"Cyber Security",
description:"Learn cyber security fundamentals"
},

{
id:2,
title:"Network Security",
description:"Learn how to secure networks"
},

{
id:3,
title:"Ethical Hacking",
description:"Learn ethical hacking skills"
}

]

app.post("/register",(req,res)=>{

users.push(req.body)

res.json({message:"User registered successfully"})

})

app.post("/login",(req,res)=>{

const {email,password} = req.body

const user = users.find(u=>u.email==email && u.password==password)

if(user){

res.json({success:true})

}else{

res.json({success:false})

}

})

app.get("/courses",(req,res)=>{

res.json(courses)

})

app.listen(3000,()=>{

console.log("Server running on port 3000")

})