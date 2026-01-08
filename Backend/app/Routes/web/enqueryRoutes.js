const express = require("express");
const {
  enquireInsert,
  enquiryList,
  deleteEnquiry,
  updateEnquiry,
} = require("../../controller/web/enquetController");

const enqueryRoutes = express.Router();

enqueryRoutes.post("/enquiry-insert", enquireInsert);
enqueryRoutes.get("/enquiry-list", enquiryList);
enqueryRoutes.delete("/enquiry-delete/:id", deleteEnquiry);
enqueryRoutes.put("/enquiry-update/:id", updateEnquiry);

module.exports = enqueryRoutes;
