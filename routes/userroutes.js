const express = require('express')
const router = express.Router();

const usercontroller = require('../controllers/usercontroller.js')

// get all users 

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