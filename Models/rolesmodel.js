const { DataTypes } = require("sequelize");
const { sequelize } = require("../database/config");
const { User } = require("./usermodels");


const Roles = sequelize.define("Roles",{
    id : { type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },
    rolesname : { type : DataTypes.STRING,
        allowNull : false
    }
},{tableName : "Roles", timestamps : true})



User.belongsToMany(Roles,{through : "userhasroles"})
Roles.belongsToMany(User, {through :  "userhasroles" })





module.exports = {
    Roles
}