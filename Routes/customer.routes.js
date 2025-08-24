const express = require("express")
const { createcustomeruser, createwithorder } = require("../controller/customercontroller")


const customerrouter = express.Router()

customerrouter.post("/createwithuser",async(req,res)=>{
    const data = req.body
    const customer = await createcustomeruser(data)
    customer ? res.status(200).json({customer}) : res.status(400).json({message : "err"}) 
})

customerrouter.post("/withorder",async (req,res)=>{
const data = req.body
const result = await createwithorder(data)
result ? res.status(200).json({result}) : res.status(400).json({message : "error"})
})




module.exports = {
    customerrouter
}