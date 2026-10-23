const Listing = require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req, res, next) => {
    let { category, q } = req.query;
    let query = {};

    // 1. Category Filtering Logic
    if (category) {
        query.category = category;
    }

    // 2. Search Logic (Where required, When/Who optional)
    if (q) {
        query.$or = [
            { location: { $regex: q, $options: "i" } },
            { country: { $regex: q, $options: "i" } },
            { title: { $regex: q, $options: "i" } }
        ];
    }

    let allListings = await Listing.find(query);
    res.render("listings/index.ejs", { allListings, selectedCategory: category || "" });
};

module.exports.renderNewForm = (req, res, next) => {
    res.render("listings/new.ejs");
}

module.exports.index = async (req, res) => {
    let { category, q } = req.query;
    let query = {};

    if (category) {
        query.category = category;
    }

    if (q) {
        query.$or = [
            { location: { $regex: q,$options: "i" } },
            { country: { $regex: q,$options: "i" } },
            { title: { $regex: q,$options: "i" } }
        ];
    }

    let allListings = await Listing.find(query);

    // Agar destination search karne par koi listing na mile
    if (q && allListings.length === 0) {
        req.flash("error", `No listings found for "${q}"!`);
        return res.redirect("/listings"); // Ya wapas render kar sakte hain
    }

    res.render("listings/index.ejs", { allListings, selectedCategory: category || "" });
};

module.exports.createListing = async (req, res, next) => {

    let fullQuery = `${req.body.listing.location}, ${req.body.listing.country}`;

    let response = await geocodingClient.forwardGeocode({
        query: fullQuery,
        limit: 1,
    })
    .send();


    let url = req.file.path;
    let filename = req.file.filename;
    
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url, filename};
    newListing.geometry = response.body.features[0].geometry;
    let savedListing = await newListing.save();
    console.log(savedListing);
    console.log(response.body.features[0].geometry);
    req.flash("success", "New Listing Created!");
    res.redirect("/listings"); 
}

module.exports.showListing = async (req, res, next) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate("owner")
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            },
        });
        
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    
    // Fetch all listings if your show.ejs template needs them (e.g., for a map or dropdown)
    const allListings = await Listing.find({}); 

    res.render("listings/show.ejs", { listing, mapToken: process.env.MAP_TOKEN, allListings });
};

module.exports.renderEditForm = async (req, res, next) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Listing you requested for does not exits!")
        res.render("/listings")
    }

    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
    res.render("listings/edit.ejs", { listing, originalImageUrl });
}

module.exports.updateListing = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.
    findByIdAndUpdate(id, { ...req.body.listing });

    // Set the default if an empty string is sent as the image URL.
    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename};
        await listing.save();
    }
   

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing = async (req, res, next) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "New Listing Deleted!");
    res.redirect("/listings")
}