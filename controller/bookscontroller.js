const { Author } = require("../Models/authormodel")
const { books } = require("../Models/booksmodel")


const createbook = async (data)=>{
    const x = await books.create(data)
    return x.dataValues
}

const createauthorbook = async (data)=>{
    const x = await books.create(data,{include : [Author]})
    return x.dataValues
}


const deletebook = async (ID)=>{
    const x = await books.destroy({where : {id : ID }})
    return x
}





module.exports = {
    createbook,createauthorbook,deletebook
}