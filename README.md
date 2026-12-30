# 🌍 WanderLust

A full-stack Airbnb-inspired travel accommodation web application built with **Node.js, Express.js, MongoDB, and EJS** following the **MVC architecture**. Users can explore vacation rentals, manage their own listings, leave reviews, view property locations on interactive maps, and complete secure bookings via Razorpay.

🔗 **Live Demo:** [WanderLust on Render](https://wanderlust-hjzg.onrender.com/listings) *(Note: Render free tier may take 30–60s to wake up on the first visit)*

---

## ✨ Features

* **Authentication & Authorization:** Secure signup, login, logout, and route protection using Passport.js (`passport-local`) with persistent sessions.
* **Listings Management (CRUD):** Full create, read, update, and delete workflow with owner-only authorization for edits and deletions.
* **Online Booking & Payments (Razorpay):** Seamless property booking flow with Razorpay checkout integration, order creation, and server-side payment signature verification.
* **Interactive Maps (Mapbox):** Dynamic geocoding and interactive map pins via Mapbox GL JS to display exact property locations.
* **Cloud Image Uploads (Cloudinary):** Multer + Cloudinary integration for reliable image uploads and cloud storage.
* **Reviews & Ratings:** Authenticated users can post and delete star ratings and reviews on listings.
* **Dynamic Pricing & Tax Toggle:** Interactive switch to preview nightly prices with or without taxes.
* **Server-Side Validation & Error Handling:** Joi schemas and custom async error wrappers to prevent invalid or malformed requests.
* **Responsive UI:** Clean, mobile-friendly interface built with Bootstrap 5 and custom CSS.

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js (MVC Architecture)
* **Frontend:** EJS (with `ejs-mate`), HTML5, CSS3, Bootstrap 5, JavaScript
* **Database:** MongoDB Atlas, Mongoose ODM
* **Auth & Sessions:** Passport.js, `passport-local`, `express-session`, `connect-flash`
* **Payments:** Razorpay SDK (Order Creation & Signature Verification)
* **External APIs:** Mapbox GL JS (Geocoding & Maps), Cloudinary API (Media Storage)
* **Validation:** Joi

---

📂 Project Structure

```text
WanderLust/
├── controllers/       # Route logic controllers (MVC)
├── models/            # Mongoose schemas (Listing, Review, User, Booking)
├── public/            # Static assets (CSS, JS, images)
├── routes/            # Express router files (listing, review, user, booking)
├── views/             # EJS templates (layouts, listings, users, includes)
├── utils/             # Custom ExpressError & wrapAsync utilities
├── cloudConfig.js     # Cloudinary & Multer storage setup
├── schema.js          # Joi validation schemas
├── app.js             # Application entry point
└── package.json       # Dependencies and scripts

## 🚀 Getting Started (Local Setup)
Prerequisites
Node.js (v18+ or v21+ recommended)
MongoDB (Local instance or MongoDB Atlas cluster)
Accounts/API keys for Cloudinary, Mapbox, and Razorpay (Test Mode works for local development)


### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Rajesh07-art/wanderlust.git](https://github.com/Rajesh07-art/wanderlust.git)
   cd wanderlust

2. **Install dependencies:**
    npm install

3. **Run the application:**
    node app.js

4. **Open in browser:**
    http://localhost:8080/listings



👤 Author
Rajesh Gadari

GitHub: @Rajesh07-art
