module.exports = (req, res, next) => {
    if (!req.isAuthenticated() || req.user.role !== "admin") {
        req.flash("error", "Admin access only");
        return res.redirect("/listings");
    }

    next();
};
module.exports = (req, res, next) => {

  if (!req.user || req.user.role !== "admin") {
    req.flash("error", "Only admin can access this page");
    return res.redirect("/listings");
  }

  next();
};