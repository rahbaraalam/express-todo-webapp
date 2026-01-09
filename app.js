const express = require("express")
const mongoose = require("mongoose")
const Todo = require('./models/todo')
require('dotenv').config();
const app = express()


app.set("view engine","ejs")
app.set("views", "views");
app.use(express.static("public"))
app.use(express.urlencoded({extended:true}))

mongoose.connect(process.env.MONGO_URL)
    .then(()=> console.log('db connected'))
    .catch(err => console.log(err))

app.get("/", async (req,res)=>{
    const todos =await  Todo.find();
    res.render("index" , {todos})
})

//create route
app.post('/add', async (req,res)=>{
    await Todo.create({
        title: req.body.title  ,
        content: req.body.content ,
    })
    res.redirect('/')
    
})

//delete route
app.post("/delete/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  
  res.redirect("/");
});


app.listen(3000,()=>{
    console.log("server is running on http://localhost:3000")
})