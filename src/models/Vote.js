const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema({
  voterId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  ballotId: { type: String, unique: true },
  sections: [{ section: String, choice: String }],
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Vote", voteSchema);
