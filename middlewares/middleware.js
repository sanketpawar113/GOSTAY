const listing = require("../models/listing")
const review = require("../models/review")

const expressError = require("../utils/expressErrors.js");
const {listingSchema,reviewSchema} = require("../Schema.js");

module.exports.isLoggedin = (req,res,next)=>{
    console.log(req.path,"..",req.originalUrl)
     if(!req.isAuthenticated()){
        //redirect url
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","you must logged-in befour Doing anything")
        return res.redirect("/login");
    }
    next();
}

module.exports.saveRedirectUrl = (req,res,next) =>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

module.exports.isOwner = async (req,res,next) =>{
    let {id} = req.params;
    let foundListing = await listing.findById(id);
    if(!foundListing.owner.equals(res.locals.currUser._id)){
        req.flash("error", "You are not a owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

//joi for Schema validation listing
module.exports.validatelisting = (req,res,next) => {
    let {error} = listingSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",")
        throw new expressError(401, errMsg);
    } else {
        next();
    }
}

//joi for Schema validation review
module.exports.validatereview = (req,res,next) => {
    let {error} = reviewSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",")
        throw new expressError(401, errMsg);
    } else {
        next();
    }
}

module.exports.isreviewauthor = async (req,res,next) =>{
    const { id, reviewId } = req.params; 
    const foundReview = await review.findById(reviewId);
    if (!foundReview.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();

}