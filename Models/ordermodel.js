const { DataTypes } = require("sequelize");
const { sequelize } = require("../database/config");
const { customers } = require("./customermodel");
const { books } = require("./booksmodel");


const order = sequelize.define("order",{
    id : {type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },
    orderbook : { type : DataTypes.STRING,
        allowNull : false
    }
},{tableName : "order" ,timestamps : true})




customers.hasMany(order)
order.belongsTo(customers)



order.belongsToMany(books,{through : "orderhasbook"})
books.belongsToMany(order,{through : "orderhasbook"})



module.exports = {
    order
}
