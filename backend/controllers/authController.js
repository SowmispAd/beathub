const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

exports.register = async (req,res)=>{
    try{

        const {username,email,password} = req.body

        const hashedPassword = await bcrypt.hash(password,10)

        const user = await User.create({
            username,
            email,
            password:hashedPassword
        })

        res.json(user)

    }catch(err){
        res.status(500).json(err.message)
    }
}
