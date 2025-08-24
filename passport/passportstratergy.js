const passport = require("passport")

const {Strategy,ExtractJwt} = require("passport-jwt");
const { User } = require("../Models/usermodels");


passport.use( new Strategy({ jwtFromRequest : ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey : process.env.JWT_SECRET},
    async (jwtDataPayload,done)=>{
        const x = await User.findOne({where : { id : jwtDataPayload.id, isactive : true}})
        if(!x){return done(null,false)}
        else {
           // delete x.Datavalues.password
            return done(null,x.dataValues)
        }

    })
)



module.exports = {
    passport
}