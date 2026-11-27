require('dotenv').config();
const mongoose = require('mongoose')

const dbconnect = async () => {
 try{
await mongoose.connect(process.env.MONGO_URI);
console.log("database connected")
 }
 catch(err){
   console.log(err);
   process.exit(1);
 }
}

module.exports=dbconnect;