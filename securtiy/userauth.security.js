const userauth = require ("../service/user.service")
const jwt = require("jsonwebtoken")

const registerapi = async (req,res,next) => {
    try{
        const {username , email,password,role}=req.body
        if(!username ||!email ||!password || !role){
            
            return res.status(400).json({message:"all fields are required"})
        }
        const user = await userauth.registeruuser(username,email,password,role)

        return res.status(200).json({message:"user account created"})
    }catch(err){
        next(err)
    }
    }
    

    const loginapi = async (req,res,next) => {
        try{
            const {email,password}=req.body
            if(!email||!password){
                return res.status(400).json("both fields are required")
            }
            const user = await userauth.loginuser(email,password);
            
            // jwt token 

            const token= jwt.sign(
                {userId: user._id, username: user.username, email: user.email,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {expiresIn:process.env.JWT_EXPIRE}
                
            )
             res.status(200).json({message:"login succesfully",token})


        }catch(err){
            next(err)
        }
    }
    module.exports = {registerapi,loginapi}