const Booking = require("../models/booking");
const Listing = require("../models/listing");

/* =========================================
   PAYMENT SUMMARY PAGE
========================================= */
module.exports.paymentPage = async (req, res) => {

  const { id } = req.params;

  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing not found");
    return res.redirect("/listings");
  }

  const { checkIn, checkOut, guests } = req.body;

  const start = new Date(checkIn);
  const end = new Date(checkOut);

  const totalDays = Math.ceil(
    (end - start) / (1000 * 60 * 60 * 24)
  );

  const nights = totalDays > 0 ? totalDays : 1;

  const roomPrice = nights * listing.price;
  const tax = Math.round(roomPrice * 0.18);
  const totalPrice = roomPrice + tax;

  res.render("booking/payment.ejs", {
    listing,
    checkIn,
    checkOut,
    guests,
    nights,
    roomPrice,
    tax,
    totalPrice
  });

};

/* =========================================
   FINAL CONFIRM BOOKING
========================================= */
module.exports.createBooking = async (req, res) => {

  const { id } = req.params;

  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing not found");
    return res.redirect("/listings");
  }

  const { checkIn, checkOut, guests } = req.body;

  const start = new Date(checkIn);
  const end = new Date(checkOut);

  const totalDays = Math.ceil(
    (end - start) / (1000 * 60 * 60 * 24)
  );

  const nights = totalDays > 0 ? totalDays : 1;

  const roomPrice = nights * listing.price;
  const tax = Math.round(roomPrice * 0.18);
  const totalPrice = roomPrice + tax;

  const newBooking = new Booking({
    user: req.user._id,
    listing: id,
    checkIn,
    checkOut,
    guests,
    totalPrice,
    status: "Pending"
  });

  await newBooking.save();

  req.flash(
    "success",
    "Booking confirmed! Payment will be collected offline."
  );

  res.redirect("/dashboard");

};

/* =========================================
   CANCEL BOOKING
========================================= */
module.exports.cancelBooking = async (req, res) => {

  const { bookingId } = req.params;

  const booking = await Booking.findById(bookingId);

  if (!booking) {
    req.flash("error", "Booking not found");
    return res.redirect("/dashboard");
  }

  if (!booking.user.equals(req.user._id)) {
    req.flash("error", "Unauthorized action");
    return res.redirect("/dashboard");
  }

  booking.status = "Rejected";

  await booking.save();

  req.flash("success", "Booking cancelled successfully");
  res.redirect("/dashboard");

};