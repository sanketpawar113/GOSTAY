const User = require("../models/user");

module.exports.signupform = (req,res)=>{
    res.render("users/signup.ejs")
}

module.exports.createsignup = async(req,res)=>{
   try{
    let {username,email,password} = req.body;
    const newUser = new User({email,username});
    const registeruser = await User.register(newUser,password);
    console.log(registeruser);
    // login atomatic after signup
    req.login(registeruser,(err)=>{
      if(err){
      return next(err);
    }
    req.flash("success","WellCome To GOTRAVEL");
    res.redirect("/listings");
    })
   }catch(err){
     req.flash("error",err.message);
     res.redirect("/signup");
   }
}

module.exports.loginform = (req,res)=>{
    res.render("users/login")
}

module.exports.createlogin = (req,res)=>{
   req.flash("success","WellCome Back to GOTRAVEL");
   let redirectUrl = res.locals.redirectUrl || "/listings";
   res.redirect(redirectUrl);
}

module.exports.logout = (req,res)=>{
  req.logout((err)=>{
    if(err){
      return next(err);
    }
    req.flash("success","you logged out!");
    res.redirect("/listings")
  });
}