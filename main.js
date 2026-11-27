const express = require('express');
const app = express();


const {PORT}= require ("./config/server.config");

const dbconnect = require('./config/db.config');
const errorhandler =require("./utils/errorhand")
const route = require("./route/product.route")
const authroute= require("./route/authroutes")
const dns = require("dns")
dns.setServers(["8.8.8.8","1.1.1.1"]);

app.use(express.json())
app.use(errorhandler)
app.use("/products",route)
app.use("/auth",authroute)
dbconnect();
 
    app.listen(PORT, ()=>{
        console.log(`server running on ${PORT}`)
    }
)