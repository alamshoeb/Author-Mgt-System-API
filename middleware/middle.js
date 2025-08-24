
const check = (req,res,next)=>{                              // endpoint level middleware
    if(req.headers.id){
        next()
    }else{
        res.status(400).json({message : "forbidden resource"})
    }
}


module.exports = {
    check
}