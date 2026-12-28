const mongoose = require("mongoose");

const attackSchema = new mongoose.Schema(
  {
    src_ip: {
      type: String,
      required: true,
      trim: true,
    },
    attack_type: {
      type: String,
      required: true,
      enum: ["brute_force", "scan", "bot", "unknown"],
    },
    username: {
      type: String,
      default: "unknown",
    },
    password: {
      type: String,
      default: "unknown",
    },
    protocol: {
      type: String,
      default: "SSH",
    },
    threat_score: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true, // auto adds createdAt, updatedAt
  }
);

module.exports = mongoose.model("Attack", attackSchema);