require("dotenv").config(); // must be at the top
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();


app.use(express.json());
app.use(cors());

// Routes
const enquiryRoutes = require("./app/Routes/web/enqueryRoutes");
app.use("/api/web/enquiry", enquiryRoutes);

// MongoDB connection
mongoose
  .connect(process.env.URL)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
