const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const Booking = require("../models/booking.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn } = require("../middleware.js"); // Middleware import
const Razorpay = require("razorpay");

// Razorpay instance initialization
const razorpayInstance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Booking route
router.post("/:id/book", isLoggedIn, async (req, res) => {
    let { id } = req.params;
    let { checkIn, checkOut } = req.body;
    let listing = await Listing.findById(id);
    
    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);
    const timeDiff = endDate.getTime() - startDate.getTime();
    const nights = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    if (isNaN(nights) || nights <= 0) {
        req.flash("error", "Please select valid check-in and check-out dates!");
        return res.redirect(`/listings/${id}`);
    }

    const totalPrice = nights * listing.price;
    const totalAmountInPaise = totalPrice * 100; 

    const options = {
        amount: totalAmountInPaise,
        currency: "INR",
        receipt: `receipt_order_${Date.now()}`
    };

    const order = await razorpayInstance.orders.create(options);
    
    res.render("bookings/checkout.ejs", { 
        order, 
        listing, 
        checkIn, 
        checkOut, 
        nights,
        totalPrice,
        razorpayKey: process.env.RAZORPAY_KEY_ID 
    });
});

module.exports = router;


// Booking save karne ke liye route
router.post("/:id/confirm", isLoggedIn, wrapAsync(async (req, res) => {
    try {
        let { id } = req.params;
        let { checkIn, checkOut, totalPrice, paymentId } = req.body;

        const newBooking = new Booking({
            listing: id,
            user: req.user._id,
            checkIn,
            checkOut,
            totalPrice: Number(totalPrice),
            paymentStatus: 'Paid',
            razorpayPaymentId: paymentId
        });

        await newBooking.save();
        return res.status(200).json({ success: true });
    } catch (err) {
        console.error("Error saving booking to DB:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
}));