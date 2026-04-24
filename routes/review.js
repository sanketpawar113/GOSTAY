const express = require("express");
const router = express.Router({mergeParams : true});
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedin,validatereview,isreviewauthor} = require("../middlewares/middleware.js")
const reviewController = require("../controllers/review.js");


//review
//post rout
router.post("/",isLoggedin,validatereview,wrapAsync(reviewController.createreview));

//DELETE review tout
router.delete("/:reviewId", isLoggedin, isreviewauthor, wrapAsync(reviewController.deletereview));


module.exports = router;