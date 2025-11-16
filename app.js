const express = require('express')

const app = express();


app.get('/' , (req , res)=>{
    res.send("hello node js is working ")
})


let user = [
    {id : 1 ,
        name : "ali"
    },
    {
        id :2 ,
        name : "rohan "
    },
]

    app.get("/user" , (req ,res)=>{
        res.send(user)
    })

    //GET a user by id

    app.get("/user/:id" , (req ,res)=>{
        const users   = user.find(u => u.id === parseInt(req.params.id))
        if(!users)
            return res.json('error , user not find ')
        else
            res.json(users);
    })





module.exports = app;