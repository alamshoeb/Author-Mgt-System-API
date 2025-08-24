

const bcrypt = require("bcrypt")

const { Author } = require("../Models/authormodel")
const { books } = require("../Models/booksmodel")

const { User } = require("../Models/usermodels")






const createauthor = async (data)=>{
const x = await Author.create(data)
return x.dataValues
}





const getauthor = async (authorid)=>{
    const get = await Author.findOne({where : { id : authorid },include :{model : User }})
    return get
}




    


const createauthoruser = async (data)=>{
    const encpt = await bcrypt.hash(data.User.password,10)
    data.User.password = encpt
    const createdata = await Author.create(data,{include : [User]})
    return createdata;
}


    



const authordelete = async (authorid)=>{
    const data = await Author.destroy({where : { id : authorid}})
    return data
}




const updateauthor = async (authorid ,data)=>{
    const x = await Author.findOne({where : { id : authorid}})
    if (!x){return null}
    else {
        const newdata = await Author.update(data,{where : { id : authorid}})
          return newdata
    }
    }
    



const assignbook = async (data)=>{
    const x = await  Author.findOne({where : { id : data.authorid}})
    const y =  await books.findOne({wheere : { id :data.bookid}})
    if(!x || !y){return null}
    else {
        const assign = x.addBooks(y)
        return assign
    }
}











module.exports = {
    createauthor,authordelete,updateauthor,createauthoruser,
    assignbook,getauthor
}