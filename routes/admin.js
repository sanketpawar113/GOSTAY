const express = require("express");
const router = express.Router();

const adminController = require("../controllers/admin");
const wrapAsync = require("../utils/wrapAsync");
const isAdmin = require("../middlewares/isAdmin");

/* =========================================
   DASHBOARD
========================================= */

router.get(
  "/",
  isAdmin,
  wrapAsync(adminController.dashboard)
);

/* =========================================
   USERS MANAGEMENT
========================================= */

router.get(
  "/users",
  isAdmin,
  wrapAsync(adminController.usersPage)
);

router.delete(
  "/users/:id",
  isAdmin,
  wrapAsync(adminController.deleteUser)
);

/* =========================================
   LISTINGS MANAGEMENT
========================================= */

router.get(
  "/listings",
  isAdmin,
  wrapAsync(adminController.listingsPage)
);

router.delete(
  "/listings/:id",
  isAdmin,
  wrapAsync(adminController.deleteListing)
);

/* =========================================
   BOOKINGS MANAGEMENT
========================================= */

router.get(
  "/bookings",
  isAdmin,
  wrapAsync(adminController.bookingsPage)
);

/* Approve Booking */
router.put(
  "/bookings/:id/approve",
  isAdmin,
  wrapAsync(adminController.approveBooking)
);

/* Reject Booking */
router.put(
  "/bookings/:id/reject",
  isAdmin,
  wrapAsync(adminController.rejectBooking)
);

/* Optional Old Route Support */
router.put(
  "/bookings/:id/confirm",
  isAdmin,
  wrapAsync(adminController.confirmBooking)
);

module.exports = router;