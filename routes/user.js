const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const {saveRedirectUrl} = require("../middlewares/middleware.js")
const userController = require("../controllers/user.js");
const profileController = require("../controllers/profile");
const { isLoggedin } = require("../middlewares/middleware");


//signup form
//router.route
router
.route("/signup")
.get(userController.signupform)
.post(wrapAsync(userController.createsignup));// create sign-up

// login form
router
.route("/login")
.get(userController.loginform)
.post(saveRedirectUrl,passport.authenticate("local",{failureRedirect : "/login" , failureFlash : true}),userController.createlogin);//create login

//logout
router.get("/logout",userController.logout);
router.get(
    "/profile",
    isLoggedin,
    wrapAsync(profileController.profilePage)
);

module.exports = router;