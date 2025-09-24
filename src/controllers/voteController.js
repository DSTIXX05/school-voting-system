const User = require("../models/User");
const Vote = require("../models/Vote");
const generateBallotId = require("../utils/generateBallotId");

exports.castVote = async (req, res) => {
  const userId = req.user.userId; // from JWT middleware
  const { sections } = req.body;

  const user = await User.findById(userId);
  if (!user || user.hasVoted)
    return res.status(400).json({ msg: "Already voted" });

  const ballotId = generateBallotId();

  await Vote.create({ voterId: user._id, ballotId, sections });
  user.hasVoted = true;
  await user.save();

  res.json({ msg: "Vote recorded", ballotId });
};
