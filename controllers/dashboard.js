const Booking = require("../models/booking");
const Listing = require("../models/listing");

module.exports.userDashboard = async (req, res) => {

    const myBookings = await Booking.find({
        user: req.user._id
    })
    .populate("listing")
    .sort({ createdAt: -1 });

    const myListings = await Listing.find({
        owner: req.user._id
    });

    const totalBookings = myBookings.length;

    const confirmed = myBookings.filter(
        b => b.status === "Confirmed"
    ).length;

    const cancelled = myBookings.filter(
        b => b.status === "Cancelled"
    ).length;

    res.render("dashboard/user.ejs", {
        myBookings,
        myListings,
        totalBookings,
        confirmed,
        cancelled
    });
};