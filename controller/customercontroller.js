
const { books } = require("../Models/booksmodel")
const { customers } = require("../Models/customermodel")
const { order } = require("../Models/ordermodel")
const { User } = require("../Models/usermodels")









const createwithorder = async (data)=>{
    const x = await customers.create(data,{include  : [order]})
return x.dataValues}






const createcustomeruser = async (data)=>{
    const x = await customers.create(data,{include : [User]})
    return x.dataValues
}




const assignbookwithcustomer = async (data)=>{
    const x =await  customers.findOne({where : { id : data.customerid }})
    const y = await order.findOne({where : { id : data.orderid}})
    if(!x || !y){return null}
    else {
        const z = x.addOrder(y)
        return z
    }
}



module.exports = {
    createcustomeruser,createwithorder,assignbookwithcustomer
}