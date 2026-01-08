const { enquiremodels } = require("../../model/enquermodel");

// Insert
const enquireInsert = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const enquiry = new enquiremodels({ name, email, phone });

    // Save the enquiry and store the result
    const saved = await enquiry.save();

    // Send the saved document back to frontend
    res.send({ status: 1, msg: "Data inserted successfully", data: saved });
  } catch (err) {
    res.send({ status: 480, msg: "Email already exists" });
  }
};


// const enquireInsert = async (req, res) => {
//   try {
//     const { name, email, phone, message } = req.body;

//     if (!name || !email || !phone) {
//       return res.status(400).json({
//         success: false,
//         message: "Name, email and phone are required",
//       });
//     }

//     const enquiry = await Enquiry.create({
//       name,
//       email,
//       phone,
//       message,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Enquiry submitted successfully",
//       data: enquiry,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// List
const enquiryList = async (req, res) => {
  const enquiry = await enquiremodels.find();
  res.send({ status: 1, msg: "Enquiry list", data: enquiry });
};

// Delete
const deleteEnquiry = async (req, res) => {
  const { id } = req.params;
  const deleted = await enquiremodels.deleteOne({ _id: id });
  res.send({ status: 1, msg: "Enquiry deleted", deleted });
};

// Update
const updateEnquiry = async (req, res) => {
  const { id } = req.params;
  const { name, email, phone } = req.body;

  const updated = await enquiremodels.updateOne(
    { _id: id },
    { $set: { name, email, phone } }
  );

  res.send({ status: 1, msg: "Enquiry updated", updated });
};

module.exports = {
  enquireInsert,
  enquiryList,
  deleteEnquiry,
  updateEnquiry,
};
