const { DataTypes } = require("sequelize");
const { sequelize } = require("../database/config");
const { User } = require("./usermodels");

const customers = sequelize.define("customers",{
    id :
     {type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },
    customername : {
        type : DataTypes.STRING,
        allowNull : false
    }

},{tableName : "customers",timestamps : true})


User.hasOne(customers)
customers.belongsTo(User)



module.exports = {
    customers
}