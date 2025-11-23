const express=require("express")
const cors=require("cors")
const jwt=require("jsonwebtoken")
const mongoose=require("mongoose")
const {createuserinput,signinuserinput,bloguserinput}=require("./type")
const {usermodel, blogmodel}=require("./model")

mongoose.connect("mongodb+srv://rachelmathew2002:rachel123@cluster0.i2r2sio.mongodb.net/blog")

const app=express()
app.use(cors())
app.use(express.json())

app.post("/signup",function(req,res){
    const {success,data}=createuserinput.safeParse(req.body)
    if (!success)
    {
        return res.status(411).json("incorrect input")
    }
    usermodel.create({
        username:data.username,
        password:data.password,
        name:data.name
    })
    res.json("signup")
})

app.post("/signin",function(req,res){
    const {success,data}=signinuserinput.safeParse(req.body)
    if(!success)
    {
        return res.status(411).json("incorrect input")
    }
    usermodel.findOne({
        username:data.username,
        password:data.password
    }).then(user=>{
        if(!user)
        {
            return res.status(401).json("invalid username or password")
        }
        else{
            const token=jwt.sign({username:data.username},"123random")
            res.json({token:token})
        }
    })

   
})
app.post("/blog",function(req,res){
    const token=req.headers.token;
    const username=jwt.verify(token,"123random")
    const {success,data}=bloguserinput.safeParse(req.body)
    if(!success){
        return res.status(411).json("incorrect input")
    }
    blogmodel.findOne({
        title:data.title,
        content:data.content,
        username:username
    }).res.json("blog created")
})
app.get("/blogs",function(req,res){
    const token=req.headers.token
    const username=jwt.verify(token,"123random")
    blogmodel.findMany({
        username:username
    }).then(function(blogs){
        res.json({blogs:blogs})
    })
})
app.get("/blog/:blogid",function(req,res){
    const token=req.headers.token;
    const username=jwt.verify(token,"123random")

    blogmodel.findOne({
        username:username,
        id:req.params.blogid
    }).then(function(blog){
        res.json({blog:blog})
    })
})

app.listen(4000);