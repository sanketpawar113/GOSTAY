const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const bookingSchema = new Schema(
{
  user: {
    type: Schema.Types.ObjectId,
    ref: "User"
  },

  listing: {
    type: Schema.Types.ObjectId,
    ref: "Listing"
  },

  checkIn: Date,
  checkOut: Date,

  guests: Number,

  totalPrice: Number,

  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  }
},
{ timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);