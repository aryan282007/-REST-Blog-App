const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
app.use(express.urlencoded ({extended : true}));
const {v4 :uuidv4 } =require("uuid");
const methodOverride = require('method-override')

app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride('_method'))

let posts = [{
  id : uuidv4(),
  username : "Aryan yadav",
  content : "Currently i was leaning MERN stack "
             },
             {
   id : uuidv4(),
   username : "Divyansh",
   content : "I love to going gym daily "
             },
            {
   id : uuidv4(),
   username : "aman",
   content : "I don't know what should I post"           
            }];

app.get("/home",(req,res)=>{
  res.render("index.ejs",{posts});
});

app.get("/upload",(req,res)=>{
  res.render("upload.ejs");
});
app.post("/home",(req,res)=>{
  console.log(req.body);
  let id =uuidv4();
  let {username,content} = req.body;
  posts.push({id,username,content});
  res.redirect("/home");
});

app.get("/home/:id",(req,res)=>{
let {id} = req.params;
let post = posts.find((p)=>(id === p.id));
res.render("show.ejs",{post});
});

app.patch("/home/:id",(req,res)=>{
let {id} = req.params;
let newContent = req.body.content;
let post = posts.find((p)=>(id === p.id));
post.content = newContent;
res.redirect("/home");
});

app.get("/home/:id/edit", (req , res)=>{
let {id} = req.params;
let post = posts.find((p)=>(id === p.id));
res.render("edit.ejs", {post});
});

app.delete("/home/:id", (req , res)=>{
let {id} = req.params;
posts = posts.filter((p)=>(id !== p.id));
res.redirect("/home");
});


app.listen(port,()=>{
console.log(`server is start at ${port}`);
});
