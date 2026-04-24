const User = require("../models/user");
const Listing = require("../models/listing");
const Booking = require("../models/booking");

/* ==============================
   DASHBOARD (OWN DATA ONLY)
============================== */
module.exports.dashboard = async (req, res) => {

  const adminId = req.user._id;

  const myListings = await Listing.find({
    owner: adminId
  });

  const listingIds = myListings.map(item => item._id);

  const allBookings = await Booking.find({
    listing: { $in: listingIds }
  });

  const userIds = [...new Set(
    allBookings.map(item => item.user.toString())
  )];

  const recentBookings = await Booking.find({
    listing: { $in: listingIds }
  })
  .populate("user")
  .populate("listing")
  .sort({ createdAt: -1 })
  .limit(5);

  res.render("admin/dashboard.ejs", {
    users: userIds.length,
    listings: myListings.length,
    bookings: allBookings.length,
    recentBookings
  });

};

/* ==============================
   ONLY MY USERS
============================== */
module.exports.usersPage = async (req, res) => {

  const myListings = await Listing.find({
    owner: req.user._id
  });

  const listingIds = myListings.map(item => item._id);

  const bookings = await Booking.find({
    listing: { $in: listingIds }
  }).populate("user");

  const uniqueUsers = [];
  const used = new Set();

  bookings.forEach(item => {
    const id = item.user._id.toString();

    if (!used.has(id)) {
      used.add(id);
      uniqueUsers.push(item.user);
    }
  });

  res.render("admin/users.ejs", {
    allUsers: uniqueUsers
  });

};

/* ==============================
   ONLY MY LISTINGS
============================== */
module.exports.listingsPage = async (req, res) => {

  const allListings = await Listing.find({
    owner: req.user._id
  }).populate("owner");

  res.render("admin/listings.ejs", {
    allListings
  });

};

/* ==============================
   ONLY BOOKINGS OF MY LISTINGS
============================== */
module.exports.bookingsPage = async (req, res) => {

  const myListings = await Listing.find({
    owner: req.user._id
  });

  const listingIds = myListings.map(item => item._id);

  const allBookings = await Booking.find({
    listing: { $in: listingIds }
  })
  .populate("user")
  .populate("listing")
  .sort({ createdAt: -1 });

  res.render("admin/bookings.ejs", {
    allBookings
  });

};

/* ==============================
   DELETE ONLY MY LISTING
============================== */
module.exports.deleteListing = async (req, res) => {

  await Listing.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id
  });

  req.flash("success", "Listing deleted");
  res.redirect("/admin/listings");

};

/* ==============================
   APPROVE ONLY MY BOOKINGS
============================== */
module.exports.approveBooking = async (req, res) => {

  const booking = await Booking.findById(req.params.id)
    .populate("listing");

  if (
    booking &&
    booking.listing.owner.equals(req.user._id)
  ) {
    booking.status = "Approved";
    await booking.save();
  }

  req.flash("success", "Booking approved");
  res.redirect("/admin/bookings");

};

/* ==============================
   REJECT ONLY MY BOOKINGS
============================== */
module.exports.rejectBooking = async (req, res) => {

  const booking = await Booking.findById(req.params.id)
    .populate("listing");

  if (
    booking &&
    booking.listing.owner.equals(req.user._id)
  ) {
    booking.status = "Rejected";
    await booking.save();
  }

  req.flash("error", "Booking rejected");
  res.redirect("/admin/bookings");

};