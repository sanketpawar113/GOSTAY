const Listing = require("../models/listing.js");
const Review = require("../models/review.js");  

module.exports.createreview = async (req, res) => {
  console.log(req.params.id);

  //  get listing
  let foundListing = await Listing.findById(req.params.id);

  // create new review
  let newReview = new Review(req.body.review);
  newReview.author = req.user._id;

  // connect review to listing
  foundListing.reviews.push(newReview._id);

  await newReview.save();
  await foundListing.save();

  req.flash("success", "New Review created!");
  console.log("new review sent");

  res.redirect(`/listings/${foundListing._id}`);
};

module.exports.deletereview = async (req, res) => {
  const { id, reviewId } = req.params;

  // delete review reference in listing
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });

  // delete review itself
  await Review.findByIdAndDelete(reviewId);

  req.flash("error", "One review deleted!");
  res.redirect(`/listings/${id}`);
};
