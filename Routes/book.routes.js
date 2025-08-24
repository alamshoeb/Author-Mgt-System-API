const express = require("express")
const { createbook, createauthorbook, deletebook } = require("../controller/bookscontroller")


const bookrouter = express.Router()


bookrouter.post("/create",async (req,res)=>{
    const data = req.body
    const book = await createbook(data)
    book ? res.status(200).json({data}) : res.status(400).json({message : "err"})
})


bookrouter.post("/attach",async (req,res)=>{
const adddata = req.body
const result = await createauthorbook(adddata)
result ? res.status(200).json({newdata : result}) : res.status(400).json({message : "errr"})
})
 



bookrouter.delete("/:ID",async (req,res)=>{
    const newdata = await deletebook(Number(req.params.ID),req.body)
    newdata ? res.status(200).json({newdata}) : res.status(400).json({message : "eerrr"})
})





module.exports = {
    bookrouter
}