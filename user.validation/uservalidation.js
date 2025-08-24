const Joi = require("joi");





const loginscema = Joi.object({
    email : Joi.string().email().required(),
    password : Joi.string().min(2).max(10).required()
})




const loginvalidation = async (req,res,next)=>{
    const {error} = loginscema.validate(req.body,{abortEarly : false})
    if(error){
        const x = error.details.map((ele)=>ele.message)
        res.status(400).json({message : x})

    }
    next()
}



module.exports={
    loginvalidation
}