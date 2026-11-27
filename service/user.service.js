const usermodel = require ("../models/user.model")
const bcrypt = require ("bcrypt");

const registeruuser = async (username,email,password,role) => {
    const existinguser = await usermodel.findOne({email})
    if(existinguser){
        throw new Error("email already exists")
    }
    // passhashing 
    const passhash = await bcrypt.hash(password,10)

    const user = await usermodel.create({
        username,email,password:passhash,role
    })
    return user
}
const loginuser = async (email,password) => {
    const login = await usermodel.findOne({email}).select("+password")
     if(!login){
        throw new Error("invalid email or password ")
     }
     
    const passwordcreate = await bcrypt .compare(password, login.password)

    if (!passwordcreate){
       throw new Error ("invalid email or password")
    }
     return login
}   
module.exports = {registeruuser,loginuser}
  