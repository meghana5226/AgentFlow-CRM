const mongoose = require("mongoose");
const fetchLeads = async () => {
  try {
    const res = await axios.get(API);
    console.log("DATA:", res.data); // 👈 ADD THIS
    setLeads(res.data);
  } catch (err) {
    console.error("ERROR:", err);
  }
};

const leadSchema = new mongoose.Schema({
  name: String,
  email: String,
  company: String,
  
  status: {
    type: String,
    enum: ["New", "Contacted", "Converted"],
    default: "New"
  },
  score: Number,
  priority: String,
  recommendation: String,
}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);