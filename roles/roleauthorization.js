

const { Roles } = require("../Models/rolesmodel")
const { User } = require("../Models/usermodels")


const roleauthorisation = (requiredroles)=>{
    return async (req,res,next)=>{
        const userid = req.user.id
        const role = await User.findOne({where : { id : userid, isactive : true},include : { model : Roles}})
        const rolearr = role.dataValues.Roles.map((ele)=>ele.rolesname)
        const check = requiredroles.some((ele)=>rolearr.includes(ele))
        if(!check){
            res.status(403).json({message : " forbidden resource"})
        
        }
        else {
            next();
        }
    }
}



module.exports={
    roleauthorisation
}

