const express = require("express")
const { getauthor, createauthor, authordelete, updateauthor, createauthoruser, assignbook } = require("../controller/authorcontroller")
const { authenticatejwt } = require("../passport/passportmiddleware")
const { check } = require("../middleware/middle")


const authorrouter = express.Router()

authorrouter.use(check)                    //route level middleware

authorrouter.get("/:authorid",async (req,res)=>{
    const data = await getauthor(Number(req.params.authorid))
    data ? res.status(200).json({data}) : res.status(400).json({message : "error"})
})





authorrouter.post("/",async (req,res)=>{
    const result = req.body
    const data = await createauthor(result)
    data ? res.status(200).json({data}) : res.status({message : "error"})
})



authorrouter.delete("/:authorid",async (req,res)=>{
    const newdata = await authordelete(Number(req.params.authorid))
    newdata ? res.status(200).json({newdata}) : res.status(400).json({message : "error"})
})


authorrouter.put("/put/:authorid",async (req,res)=>{
    const updatedata = await updateauthor(Number(req.params.authorid),req.body)
updatedata ? res.status(200).json({updatedata}) : res.status(400).json({message : "err"})
})


authorrouter.post("/attach",async (req,res)=>{
    const data = req.body
    const result = await createauthoruser(data)
    result ? res.status(200).json({result}) : res.status(400).json({message : "err"})
})




authorrouter.post("/assign",async (req,res)=>{
    const data = req.body
   const  mergedata = await assignbook(data)
   mergedata ? res.status(200).json({mergedata}) : res.status(400).json({message : "err"})
})


module.exports = {
    authorrouter
}