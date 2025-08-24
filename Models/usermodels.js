const { DataTypes } = require("sequelize");
const { sequelize } = require("../database/config");



const User = sequelize.define("User",{
    id : { type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },
    username 
    : {
        type : DataTypes.STRING,
        allowNull : false,},
    email
     : { type : DataTypes.STRING,
        allowNull : false,
    },
    isactive 
    : {
        type : DataTypes.BOOLEAN,
        defaultValue : true
    },
    password 
    : {
        type : DataTypes.STRING,
        allowNull : true
    }
},{tableName :"User", timestamps : true})



module.exports = {
User
}