
const { books } = require("../Models/booksmodel")
const { customers } = require("../Models/customermodel")
const { order } = require("../Models/ordermodel")




const ordercustomer = async (data)=>{
    const x = await order.create(data, {include : [customers]})
    return x
}




const assignorderwithbooks = async (data)=>{
    const x =await  order.findOne({where : { id : data.orderid }})
    const y = await books.findOne({where : { id : data.bookid}})
    if(!x || !y){return null}
    else {
        const z = x.addBooks(y)
        return z
    }
}





module.exports = {
    ordercustomer,assignorderwithbooks
}