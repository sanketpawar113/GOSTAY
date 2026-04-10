const Listing = require("../models/listing");
const expressError = require("../utils/expressErrors");


module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listing/index.ejs", { listings: allListings });
};

module.exports.rendernewform = (req, res) => {
    res.render("listing/new.ejs");
};

module.exports.createlistingpost = async (req, res) => {
  const createListing = new Listing(req.body.newlisting);
  createListing.owner = req.user._id;

  // Handle image upload or fallback default
  if (req.file) {
    createListing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  } else {
    createListing.image = {
      url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
      filename: "default-listing",
    };
  }

  await createListing.save();
  req.flash("success", "New listing created successfully!");
  res.redirect(`/listings/${createListing._id}`);
};


module.exports.showlisting = async (req, res) => {
    const { id } = req.params;
    const showListing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: { path: "author" },
        })
        .populate("owner");

    if (!showListing) {
        throw new expressError(401, "Page not found");
    }

    res.render("listing/show.ejs", { listing: showListing });
};

module.exports.editlistingform = async (req, res) => {
    const { id } = req.params;
    const editList = await Listing.findById(id);
    res.render("listing/edit.ejs", { listing: editList });
};

module.exports.updateputlisting = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findByIdAndUpdate(id, { ...req.body.newlisting });

  // Only update image if new file is uploaded
  if (req.file) {
    listing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
    await listing.save();
  }

  req.flash("success", "Listing updated successfully!");
  res.redirect(`/listings/${id}`);
};

module.exports.deletelisting = async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("error", "One listing deleted!");
    res.redirect("/listings");
};
