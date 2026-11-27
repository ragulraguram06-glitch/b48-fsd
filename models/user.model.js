const mongoose = require ('mongoose');

const usersche= new mongoose.Schema({
   username:{
    type:String,
    required:true
   },
   email :{
    type : String,
    unique: true,
    required : true
   },
   password:{
    type:String,
    required:true,
    minlength:6
   },
   role:{
    type:String,
    required:true,
    enum:["customer","seller"]
   }
});

const users = mongoose.model("users",usersche);
module.exports =users;