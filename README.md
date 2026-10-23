# 🌍 WanderLust

> An Airbnb-inspired full-stack web application built with the MERN stack (Node.js, Express, EJS, MongoDB) that allows users to explore, create, manage, and review vacation rental listings.

---

## ✨ Features

- **User Authentication & Authorization:** Secure sign up, log in, and log out functionality using Passport.js with session management.
- **Listings Management (CRUD):** Users can create, view, edit, and delete their property listings.
- **Interactive Maps (Mapbox):** Integrated interactive maps to pinpoint property locations dynamically.
- **Image Uploads (Cloudinary):** Seamless image uploading and cloud storage for property listings.
- **Reviews & Ratings:** Authenticated users can leave reviews and ratings for specific listings.
- **Dynamic Pricing & Tax Switch:** Interactive toggle for displaying prices with or without taxes.
- **Responsive UI:** Built with Bootstrap and custom CSS for a modern, mobile-friendly interface.

---

## 🛠️ Tech Stack

- **Frontend:** EJS (Embedded JavaScript), HTML5, CSS3, Bootstrap 5, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose ODM
- **Authentication & Authorization:** Passport.js, Passport-Local
- **APIs & Services:** Mapbox GL JS, Cloudinary API
- **Validation & Security:** Joi (Server-side validation), Express Sessions, Connect-Flash

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Make sure you have installed:
- [Node.js](https://nodejs.org/) (v21 or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas)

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


📂 Project Structure

WanderLust/
│
├── controllers/      # Route logic controllers
├── models/           # Mongoose schemas (Listing, Review, User)
├── public/           # Static assets (CSS, JS, images)
├── routes/           # Express router files (listing, review, user)
├── views/            # EJS templates (layouts, listings, users)
├── utils/            # Error handling & wrapAsync utilities
├── schema.js         # Joi validation schemas
├── app.js            # Main entry point
└── package.json      # Dependencies and scripts


👤 Author
Rajesh Gadari

GitHub: @Rajesh07-art