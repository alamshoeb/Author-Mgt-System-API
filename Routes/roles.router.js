const express = require("express")
const { createrole } = require("../controller/rolescontroller")
const { rolescema } = require("../roles/rolevalidation")


const rolerouter = express.Router()



rolerouter.post("/",rolescema,async (req,res)=>{
    const data = req.body
    const newdata = await createrole(data)
    newdata ? res.status(200).json({newdata}) : res.status(400).json({message : "err"})
})



module.exports = {
    rolerouter
}