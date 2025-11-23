const mongoose=require("mongoose")

const userschema=new mongoose.Schema({
    username:String,
    password:String,
    name:String
})

const blogschema= new mongoose.Schema({
    title:String,
    content:String,
    username:String
})

const usermodel=mongoose.model("users",userschema)
const blogmodel=mongoose.model("blog",blogschema)

module.exports={
    usermodel:usermodel,
    blogmodel:blogmodel
}