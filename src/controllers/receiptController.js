const Vote = require("../models/Vote");

exports.getReceipt = async (req, res) => {
  const { ballotId } = req.params;
  const vote = await Vote.findOne({ ballotId }).populate("voterId");
  if (!vote) return res.status(404).json({ msg: "Receipt not found" });

  res.json({
    ballotId: vote.ballotId,
    voterName: vote.voterId.name,
    voterId: vote.voterId.student_ID,
    generatedAt: new Date(),
  });
};
