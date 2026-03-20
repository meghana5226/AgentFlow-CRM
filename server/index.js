const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const leadRoutes = require("./routes/leadRoutes");
app.use("/api/leads", leadRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("CRM API running");
});

// 🔥 MongoDB Connection
mongoose.connect("mongodb+srv://AgentFlow-CRM-DB:AgentFlow-CRM@cluster0.tjpdgwf.mongodb.net/?appName=Cluster0&retryWrites=true&w=majority", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("DB connected"))
.catch((err) => console.log(err));

// 🔥 Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});