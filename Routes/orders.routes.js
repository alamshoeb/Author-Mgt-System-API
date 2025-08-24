
const express = require("express")
const { ordercustomer, assignorderwithbooks } = require("../controller/ordercontroller")
const { assignbookwithcustomer } = require("../controller/customercontroller")


const orderrouter = express.Router()




orderrouter.post("/create",async (req,res)=>{
    const data = req.body
    const result = await ordercustomer(data)
    result ? res.status(200).json({result}) : res.status(400).json({message : "error"})
})



orderrouter.post("/assign",async (req,res)=>{
    const data = req.body
    const result = await assignbookwithcustomer(data)
    result ? res.status(200).json({result}) : res.status(400).json({message : "error"})
})



orderrouter.post("/mix",async (req,res)=>{
    const data = req.body
    const result = await assignorderwithbooks(data)
    result ? res.status(200).json({result}) : res.status(400).json({message : "error"})
})




module.exports = {
    orderrouter
}