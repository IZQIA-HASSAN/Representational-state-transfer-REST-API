const express = require('express')
const userroutes = require('./routes/userroutes')
const app = express();
app.use(express.json())//it is a middle ware to parse Json
const logger = require("./middlewares/authmiddleware")


// app.use(logger)
// app.use(checker)
app.use("/user" , userroutes)


// app.use() tells Express: “for any request that starts with this path, use this router”.

// /user → the base path for all routes in userRoutes.

// userRoutes → the router file we created (from routes/userRoutes.js) that contains all the route definitions.

module.exports = app;