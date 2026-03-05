const API = "http://localhost:3000"

function register(){

const name = document.getElementById("name").value
const email = document.getElementById("email").value
const password = document.getElementById("password").value

fetch(API + "/register",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name,email,password
})

})

.then(res=>res.json())
.then(data=>{
alert(data.message)
})

}

function login(){

const email = document.getElementById("email").value
const password = document.getElementById("password").value

fetch(API + "/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,password
})

})

.then(res=>res.json())
.then(data=>{

if(data.success){

alert("Login successful")

window.location="courses.html"

}else{

alert("Login failed")

}

})

}

function loadCourses(){

fetch(API + "/courses")

.then(res=>res.json())

.then(data=>{

let html=""

data.forEach(course=>{

html+=`
<div>
<h3>${course.title}</h3>
<p>${course.description}</p>
</div>
`

})

document.getElementById("courses").innerHTML=html

})

}

if(document.getElementById("courses")){

loadCourses()

}