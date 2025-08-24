

const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { Roles } = require("../Models/rolesmodel")
const { User } = require("../Models/usermodels")
const { customers } = require("../Models/customermodel")
const { order } = require("../Models/ordermodel")
const { Author } = require("../Models/authormodel")
const { books } = require("../Models/booksmodel")




const  createuser = async (data)=>{
    const encpt = await bcrypt.hash(data.password,10)
    data.password = encpt
    const x = await User.create(data)
    return x.dataValues
}


const getwith = async (usersid)=>{
    const x = await  User.findOne({where : { id : usersid ,isactive : true},include : { model : customers, include : { model : order }}})
    return x
}





const deleteuser =async (userid)=>{
    const data = await User.destroy({where : { id : userid}})
    return data
}



const updateuser = async(userid,data)=>{
    const usr = await User.findOne({where : { id : userid , isactive : true}})
    if(!usr){return null}
    else {
        const newdata = await User.update(data,{where : { id : userid}})
        return newdata
    }
}




const assignrole = async (data)=>{
    const x = await User.findOne({where : { id : data.userid}})
    const y = await Roles.findOne({where : { id : data.roleid}})
    if(!x||!y){return null}
    else { 
        const assign = x.addRoles(y)
        return assign
    }
}






const userlogin = async (data)=>{
    const userdata = await User.findOne({where : { email : data.email , isactive : true}})
if(!userdata){return null}
else {
    const breakpassword = await bcrypt.compare(data.password,userdata.dataValues.password)
    if(!breakpassword){return null}
    else {
var token = jwt.sign({
    id : userdata.dataValues.id,
    email : userdata.dataValues.email,
    isactive : userdata.dataValues.isactive
},process.env.JWT_SECRET,{expiresIn : "2h"}
)}}

return {
    id : userdata.dataValues.id,
    excesstoken : token
}



}









module.exports = {
    createuser,assignrole,userlogin,deleteuser,updateuser,getwith
}