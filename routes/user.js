const express = require("express");
const router = express.Router({ mergeParams: true });
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn } = require("../middleware.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/user.js");
const user = require("../models/user.js");
const Booking = require("../models/booking.js");
const Listing = require("../models/listing.js");

// Sign-up
router
    .route("/signup")
    .get(userController.renderSignupForm)
    .post(wrapAsync(userController.signup));


// Login
router
    .route("/login")
    .get(userController.renderLoginForm)
    .post(saveRedirectUrl, passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }), userController.login);


// Log-out
router.get("/logout", userController.logout);

module.exports = router;

// User Profile Route
router.get("/profile", isLoggedIn, async (req, res) => {
    // User ki sari listings fetch karein (agar user ne post ki hain)
    const userListings = await Listing.find({ owner: req.user._id });
    
    // User ki sari bookings fetch karein (agar booking feature add kiya hai)
    const userBookings = await Booking.find({ user: req.user._id }).populate("listing");

    res.render("users/profile.ejs", { userListings, userBookings });
});