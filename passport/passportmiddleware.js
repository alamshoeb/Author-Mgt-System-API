const { passport } = require("./passportstratergy")




const authenticatejwt = passport.authenticate("jwt",{session : false})



module.exports={
authenticatejwt
}


