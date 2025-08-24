
const express = require("express")
const { createuser, assignrole, userlogin, deleteuser, updateuser, getwith } = require("../controller/usercontroller")
const { authenticatejwt } = require("../passport/passportmiddleware")
const { loginvalidation } = require("../user.validation/uservalidation")
const { roleauthorisation } = require("../roles/roleauthorization")

const userrouter = express.Router()




userrouter.post("/",async (req,res)=>{
    const x = req.body
    const data = await createuser(x)
    data ? res.status(200).json({data}) : res.status(400).json({message : "err"})
})





userrouter.post("/assignroles",async (req,res)=>{
    const data = req.body
    const assign = await assignrole(data)
    assign ? res.status(200).json({assign}) : res.status(400).json({message : "error"})
})



userrouter.post("/login",loginvalidation,async (req,res)=>{
    const data = req.body
    const logindata = await userlogin(data)
    logindata ? res.status(200).json({logindata}) : res.status(400).json({message : "invalid user"})
})



userrouter.delete("/:userid",authenticatejwt,roleauthorisation(["supeadmin"]),async (req,res)=>{
    const data = await deleteuser(Number(req.params.userid))
    data ? res.status(200).json({data}) : res.status({message : "no delete"})
})


userrouter.put("/check/:userid",async (req,res)=>{
    const result = await updateuser(Number(req.params.userid),req.body)
    result ? res.status(200).json({newdata : result}) : res.status(400).json({message : "error"})
})



userrouter.get("/show/:usersid",async (req,res)=>{
    const data = await getwith(Number(req.params.usersid))
    data ? res.status(200).json({data}) : res.status({message : "failed"})
})




module.exports = {
    userrouter
}