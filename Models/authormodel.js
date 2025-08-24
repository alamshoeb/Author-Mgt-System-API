const { DataTypes } = require("sequelize");
const { sequelize } = require("../database/config");
const { User } = require("./usermodels");




const Author = sequelize.define("Author",{
    id : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true

    },
    authorname : {
        type : DataTypes.STRING,
        allowNull : true
    }
},{tableName : "Author",timestamps : true})


User.hasOne(Author,{allowNull : true})
Author.belongsTo(User)




module.exports = {
    Author
}