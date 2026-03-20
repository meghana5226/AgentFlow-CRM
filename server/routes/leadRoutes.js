const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");


// ==============================
// 🔥 AI SCORING FUNCTION
// ==============================
function calculateScore(lead) {
  let score = 50;

  if (lead.email.includes("@gmail")) score -= 10;
  if (lead.company.length > 5) score += 10;
  if (lead.name.length > 4) score += 5;

  score += Math.floor(Math.random() * 10); // simulate ML variance

  return Math.min(100, Math.max(0, score));
}

// ==============================
// 🤖 AI RECOMMENDATION FUNCTION
// ==============================
function getRecommendation(lead) {
  if (lead.priority === "High" && lead.status === "New") {
    return "Immediate call recommended";
  }
  if (lead.status === "Contacted") {
    return "Schedule product demo";
  }
  if (lead.status === "Converted") {
    return "Upsell premium plan";
  }
  return "Send nurture email";
}

// ==============================
// 📌 CREATE LEAD
// ==============================
router.post("/", async (req, res) => {
  try {
    const { score, priority } = calculateScore(req.body);
    const recommendation = getRecommendation({ ...req.body, priority });

    const lead = new Lead({
      ...req.body,
      score,
      priority,
      recommendation
    });

    await lead.save();
    res.status(201).json(lead);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ==============================
// 📌 GET ALL LEADS
// ==============================
router.get("/", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ==============================
// 📌 UPDATE LEAD
// ==============================
router.put("/:id", async (req, res) => {
  try {
    const { score, priority } = calculateScore(req.body);
    const recommendation = getRecommendation({ ...req.body, priority });

    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        score,
        priority,
        recommendation
      },
      { new: true }
    );

    res.json(updatedLead);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ==============================
// 📌 DELETE LEAD
// ==============================
router.delete("/:id", async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ message: "Lead deleted successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;