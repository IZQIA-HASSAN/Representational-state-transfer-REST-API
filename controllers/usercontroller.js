let user = [
    {id : 1 ,
        name : "ali"
    },
    {
        id :2 ,
        name : "rohan "
    },
]

//      exports.message = ("/message" , (req ,res)=>{
//     res.send("hell i am working ")
// })

    exports.getalluser = ("/user" , (req ,res)=>{
        res.send(user)
    })

    //GET a user by id

    exports.getuserbyid = ("/user/:id" , (req ,res)=>{
        const users   = user.find(u => u.id === parseInt(req.params.id))
        if(!users)
            return res.json('error , user not find ')
        else
            res.json(users);
    })

    // POST request , adding a new user 

    exports.createuser = ("/user" , (req,res)=>{
        const newuser = {
            id : user.length + 1 ,
            name : req.body.name,
        };
        user.push(newuser);
        res.status(201).json(newuser);
    })


    //updating full user object using PUT request
exports.updateuser = ("/user/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = user.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    user[userIndex].name = req.body.name; // updating
    res.json(user[userIndex]);
});

// deleting a user from the array 

exports.deleteuser = ('/user/:id' , (req , res)=>{
    const id = parseInt(req.params.id)
    const index = user.findIndex(user => user.id === id);

    if(index === -1){
        return res.status(404).json({message : "user not found !"})
    }
    else{
        const deleteuser = user.splice(index , 1)
        res.json({message : "user deleted" , deleteuser})
    }
});

// patching => updates only specific field 
 exports.partailupdateuser = ('/user/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = user.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "User not available" });
    }

    if (req.body.name) {
        user[index].name = req.body.name.trim();
    }

    res.json({
        message: "User updated successfully",
        user: user[index]
    });
});
