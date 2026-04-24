const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");

const {
  isLoggedin,
  isOwner,
  validatelisting
} = require("../middlewares/middleware.js");

const isAdmin = require("../middlewares/isAdmin");

const listingController = require("../controllers/listing.js");

// Cloudinary Storage
const { storage } = require("../cloudConfig.js");

// Multer
const multer = require("multer");
const upload = multer({ storage });

/* =========================================
   ALL LISTINGS + CREATE LISTING
========================================= */

router
.route("/")

// Show all listings
.get(
  wrapAsync(listingController.index)
)

// Create listing (ADMIN ONLY)
.post(
  isLoggedin,
  isAdmin,
  upload.single("newlisting[image]"),
  validatelisting,
  wrapAsync(listingController.createlistingpost)
);


/* =========================================
   NEW LISTING FORM (ADMIN ONLY)
========================================= */

router.get(
  "/new",
  isLoggedin,
  isAdmin,
  listingController.rendernewform
);


/* =========================================
   EDIT LISTING FORM
========================================= */

router.get(
  "/:id/edit",
  isLoggedin,
  isOwner,
  wrapAsync(listingController.editlistingform)
);


/* =========================================
   SHOW + UPDATE + DELETE
========================================= */

router
.route("/:id")

// Show single listing
.get(
  wrapAsync(listingController.showlisting)
)

// Update listing
.put(
  isLoggedin,
  isOwner,
  upload.single("newlisting[image]"),
  validatelisting,
  wrapAsync(listingController.updateputlisting)
)

// Delete listing
.delete(
  isLoggedin,
  isOwner,
  wrapAsync(listingController.deletelisting)
);

module.exports = router;


