const express = require('express')
const router = express.Router();
const logger = require("./middlewares/authmiddleware")

const checker = require("./middlewares/authmiddleware")

const usercontroller = require('../controllers/usercontroller.js')

// get all users 
    
// router.get("/profile", auth, (req, res) => {
//     res.json({ message: "User Profile", user: req.user });
// });

// router.get("/public", (req, res) => {
//     res.send("Anyone can access this");
// });
// router.get("/message" , checker , usercontroller.message)

router.get("/" , usercontroller.getalluser)

//get user by id 

router.get('/:id' , usercontroller.getuserbyid)

//Post create a user

router.post('/' , usercontroller.createuser)

//Put update full user

router.put('/:id' , usercontroller.updateuser)

// Patch partial update

router.patch("/:id" , usercontroller.partailupdateuser)

//Delete user

router.delete('/:id' , usercontroller.deleteuser)

module.exports = router ;