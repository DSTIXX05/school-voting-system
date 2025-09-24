const express = require("express");
const { getReceipt } = require("../controllers/receiptController");
const auth = require("../middleware/authMiddleware");
const router = express.Router();

router.get("/:ballotId", auth, getReceipt);

module.exports = router;
