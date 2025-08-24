const { DataTypes } = require("sequelize");
const { sequelize } = require("../database/config");
const { Author } = require("./authormodel");

const books = sequelize.define("books",{
id :
 { type : DataTypes.INTEGER,
    primaryKey : true,
    autoIncrement : true
},
bookname :
 { type : DataTypes.STRING,
    allowNull : false
},

},{tableName : "books" , timestamps : true})



Author.hasMany(books)
books.belongsTo(Author)



module.exports = {
    books
}