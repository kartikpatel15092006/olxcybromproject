const express = require('express'); 
const router = express.Router();

router.post('/login',(req, res) => {

    console.log("you accessed the login route");
    res.json({message: "Login successful"});
})
router.post('/register',(req, res) => {

    console.log("you accessed the register route");
    res.json({message: "Registration successful"});
})  

router.post('/logout',(req, res) => {

    console.log("you accessed the logout route");
    res.json({message: "Logout successful"});
}   )





module.exports = router;