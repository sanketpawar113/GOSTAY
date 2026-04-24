const Listing = require("../models/listing");
const Booking = require("../models/booking");
const expressError = require("../utils/expressErrors");

/* ===================================================
   INDEX + SEARCH + CATEGORY FILTER
=================================================== */
module.exports.index = async (req, res) => {

  const search = req.query.search || "";
  const category = req.query.category || "";

  let query = {};

  /* Search */
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { location: { $regex: search, $options: "i" } },
      { country: { $regex: search, $options: "i" } }
    ];
  }

  /* Category */
  if (category) {
    query.category = category;
  }

  const allListings = await Listing.find(query);

  res.render("listing/index.ejs", {
    allListings,
    search,
    category
  });

};

/* ===================================================
   NEW FORM
=================================================== */
module.exports.rendernewform = (req, res) => {
  res.render("listing/new.ejs");
};

/* ===================================================
   CREATE LISTING
=================================================== */
module.exports.createlistingpost = async (req, res) => {

  const createListing = new Listing(req.body.newlisting);

  createListing.owner = req.user._id;

  /* Multiple Images */
  if (req.files && req.files.length > 0) {

    createListing.images = req.files.map(file => ({
      url: file.path,
      filename: file.filename
    }));

    // first image fallback
    createListing.image = {
      url: req.files[0].path,
      filename: req.files[0].filename
    };
  }

  /* Single Image */
  else if (req.file) {

    createListing.image = {
      url: req.file.path,
      filename: req.file.filename
    };
  }

  /* Default Image */
  else {

    createListing.image = {
      url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
      filename: "default-listing"
    };
  }

  await createListing.save();

  req.flash("success", "New listing created successfully!");
  res.redirect(`/listings/${createListing._id}`);
};

/* ===================================================
   SHOW LISTING
=================================================== */
module.exports.showlisting = async (req, res) => {

  const { id } = req.params;

  const showListing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: { path: "author" }
    })
    .populate("owner");

  if (!showListing) {
    throw new expressError(404, "Listing not found");
  }

  res.render("listing/show.ejs", {
    listing: showListing
  });

};

/* ===================================================
   EDIT FORM
=================================================== */
module.exports.editlistingform = async (req, res) => {

  const { id } = req.params;

  const editList = await Listing.findById(id);

  if (!editList) {
    throw new expressError(404, "Listing not found");
  }

  res.render("listing/edit.ejs", {
    listing: editList
  });

};

/* ===================================================
   UPDATE LISTING
=================================================== */
module.exports.updateputlisting = async (req, res) => {

  const { id } = req.params;

  const listing = await Listing.findByIdAndUpdate(
    id,
    { ...req.body.newlisting },
    { new: true }
  );

  if (!listing) {
    throw new expressError(404, "Listing not found");
  }

  /* Multiple Images */
  if (req.files && req.files.length > 0) {

    const newImages = req.files.map(file => ({
      url: file.path,
      filename: file.filename
    }));

    if (!listing.images) {
      listing.images = [];
    }

    listing.images.push(...newImages);

    if (!listing.image) {
      listing.image = newImages[0];
    }

    await listing.save();
  }

  /* Single Image */
  else if (req.file) {

    listing.image = {
      url: req.file.path,
      filename: req.file.filename
    };

    await listing.save();
  }

  req.flash("success", "Listing updated successfully!");
  res.redirect(`/listings/${id}`);

};

/* ===================================================
   DELETE LISTING + DELETE BOOKINGS
=================================================== */
module.exports.deletelisting = async (req, res) => {

  const { id } = req.params;

  /* Delete Related Bookings First */
  await Booking.deleteMany({
    listing: id
  });

  /* Delete Listing */
  await Listing.findByIdAndDelete(id);

  req.flash("error", "Listing deleted successfully!");
  res.redirect("/listings");

};