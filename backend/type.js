const z=require("zod")

const createuserinput=z.object({
    username:z.string(),
    password :z.string(),
    name:z.string()
})

const signinuserinput=z.object({
    username:z.string(),
    password:z.string()
})

const bloguserinput=z.object({
    title:z.string(),
    content:z.string()
})

module.exports={
    createuserinput,
    signinuserinput,
    bloguserinput
}