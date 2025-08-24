const Joi = require("joi")


const createscema = Joi.object({
    rolesname : Joi.string().max(10).min(4).required()
})




// onst validater = async (req,res,next)=>{
//     const { error } =  createscema.validate(req.body,{ abortEarly:false})         //abortearly false krne se sare error ki ek array ajayegi or sab ek sath bta deta h
//       if (error){ res.status(400).json({errors : error.details.map((err)=>err.message)})
//     return 
//       }
//     next()
//     }






const rolescema = (req,res,next)=>{
    const { error } =  createscema.validate(req.body,{ abortEarly : false})
if (error){
     res.status(400).json({ errors : error.details.map((ele)=>ele.message)}) 
    
}
next()
 
}


module.exports = {
    rolescema
}