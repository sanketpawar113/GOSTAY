const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboard");
const wrapAsync = require("../utils/wrapAsync");
const { isLoggedin } = require("../middlewares/middleware");

router.get(
    "/",
    isLoggedin,
    wrapAsync(dashboardController.userDashboard)
);

module.exports = router;