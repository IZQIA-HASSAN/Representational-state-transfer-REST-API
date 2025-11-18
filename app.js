const express = require('express')
const userroutes = require('./routes/userroutes')
const app = express();
app.use(express.json())//it is a middle ware to parse Json

/


app.use("/user" , userroutes)

module.exports = app;