const express = require("express");
const router = express.Router();
const Attack = require("../models/Attack");

// AI THREAT SCORING FUNCTION
const calculateThreatScore = (attack) => {
  let score = 0;

  if (attack.attack_type === "brute_force") score += 70;
  if (attack.attack_type === "scan") score += 40;
  if (attack.attack_type === "bot") score += 60;

  if (attack.username === "root") score += 10;
  if (attack.password && attack.password.length < 6) score += 10;

  return Math.min(score, 100);
};

// POST: Add attack
router.post("/attack", async (req, res) => {
  try {
    const data = req.body;

    // validation
    if (!data.src_ip || !data.attack_type) {
      return res.status(400).json({
        success: false,
        message: "src_ip and attack_type are required",
      });
    }

    // Apply AI scoring
    data.threat_score = calculateThreatScore(data);

    const newAttack = new Attack(data);
    await newAttack.save();

    res.status(201).json({
      success: true,
      message: "Attack stored successfully",
      data: newAttack,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
});

// GET: All attacks
router.get("/attacks", async (req, res) => {
  try {
    const attacks = await Attack.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: attacks.length,
      data: attacks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// 📊 GET: Stats
router.get("/stats", async (req, res) => {
  try {
    const total = await Attack.countDocuments();

    const highThreat = await Attack.countDocuments({
      threat_score: { $gte: 70 },
    });

    const topIPs = await Attack.aggregate([
      {
        $group: {
          _id: "$src_ip",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    res.json({
      success: true,
      total_attacks: total,
      high_risk_attacks: highThreat,
      top_ips: topIPs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// 🔍 GET: Single attack
router.get("/attack/:id", async (req, res) => {
  try {
    const attack = await Attack.findById(req.params.id);

    if (!attack) {
      return res.status(404).json({
        success: false,
        message: "Attack not found",
      });
    }

    res.json({
      success: true,
      data: attack,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;