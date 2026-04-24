const express = require("express");
const router = express.Router({ mergeParams: true });

const bookingController = require("../controllers/booking");
const wrapAsync = require("../utils/wrapAsync");
const { isLoggedin } = require("../middlewares/middleware");

/* =========================================
   PAYMENT SUMMARY PAGE
========================================= */
router.post(
  "/payment",
  isLoggedin,
  wrapAsync(bookingController.paymentPage)
);

/* =========================================
   FINAL CONFIRM BOOKING
========================================= */
router.post(
  "/",
  isLoggedin,
  wrapAsync(bookingController.createBooking)
);

/* =========================================
   CANCEL BOOKING
========================================= */
router.put(
  "/:bookingId/cancel",
  isLoggedin,
  wrapAsync(bookingController.cancelBooking)
);

module.exports = router;