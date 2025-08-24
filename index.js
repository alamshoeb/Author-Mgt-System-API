const express = require("express");

require('dotenv').config();

const { sequelize } = require("./database/config");

const passport = require("passport");

const { userrouter } = require("./Routes/user.routes");
const { orderrouter } = require("./Routes/orders.routes");
const { customerrouter } = require("./Routes/customer.routes");
const { rolerouter } = require("./Routes/roles.router");
const { authorrouter } = require("./Routes/author.router");
const { bookrouter } = require("./Routes/book.routes");




const { User } = require("./Models/usermodels");
const { Author } = require("./Models/authormodel");
const { books } = require("./Models/booksmodel");
const { customers } = require("./Models/customermodel");
const { order } = require("./Models/ordermodel");
const { Roles } = require("./Models/rolesmodel");




const app = express()

// app.use(                                                       //example of app level middlewares
    
// (req,res,next)=>{
//     if(req.headers.token){
//         next()
//     }else{
//         res.status(400).json({message : "forbidden resource"})
//     }
// }

// )



app.use(express.json())
app.use(passport.initialize())
app.use("/User",userrouter)
app.use("/order",orderrouter)
app.use("/customers",customerrouter)
app.use("/Roles",rolerouter)
app.use("/Author",authorrouter)
app.use("/books",bookrouter)








app.listen(3020,async ()=>{
    try {
        await sequelize.authenticate()
        await sequelize.sync()
        await User.sync({alter : true})
        await Author.sync({alter : true})
        await books.sync({alter : true})
        await customers.sync({alter : true})
        await order.sync({alter : true})
        await Roles.sync({alter : true})
    console.log("aplication running on port : 3020");
    
    } catch (error) {
        console.log("unable to start application  : ",error);
        
        
    }})