const User = require("../models/user");


module.exports.signupform = (req,res)=>{
    res.render("users/signup.ejs")
}

module.exports.createsignup = async (req, res, next) => {

  try {

    const {
      username,
      email,
      password,
      role,
      adminCode
    } = req.body;

    let finalRole = "user";

    // Only check code if admin selected
    if (role === "admin") {

      if (adminCode !== "12345") {
        req.flash("error", "Invalid Admin Secret Code");
        return res.redirect("/signup");
      }

      finalRole = "admin";
    }

    const newUser = new User({
      username,
      email,
      role: finalRole
    });

    const registeredUser =
      await User.register(newUser, password);

    req.login(registeredUser, err => {
      if (err) return next(err);

      req.flash("success", "Welcome to GO-Stay!");
      res.redirect("/listings");
    });

  } catch (err) {

    req.flash("error", err.message);
    res.redirect("/signup");

  }

};
module.exports.loginform = (req,res)=>{
    res.render("users/login")
}

module.exports.createlogin = (req, res) => {

  const selectedRole = req.body.role;

  if (req.user.role !== selectedRole) {

    req.logout(function(err){});

    req.flash("error", "Wrong login role selected");
    return res.redirect("/login");
  }

  req.flash("success", "Welcome back!");

  if(req.user.role === "admin"){
    return res.redirect("/admin");
  }

  res.redirect("/listings");
};

module.exports.logout = (req,res)=>{
  req.logout((err)=>{
    if(err){
      return next(err);
    }
    req.flash("success","you logged out!");
    res.redirect("/listings")
  });
}
