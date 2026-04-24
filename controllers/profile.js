const User = require("../models/user");
const Booking = require("../models/booking");
const Listing = require("../models/listing");

module.exports.profilePage = async (req, res) => {

    const user = await User.findById(req.user._id);

    const totalBookings = await Booking.countDocuments({
        user: req.user._id
    });

    const totalListings = await Listing.countDocuments({
        owner: req.user._id
    });

    res.render("users/profile.ejs", {
        user,
        totalBookings,
        totalListings
    });
};