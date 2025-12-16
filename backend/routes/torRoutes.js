const express = require("express");
const router = express.Router();
const { getNodes } = require("../controllers/torController");

router.get("/nodes", getNodes);

module.exports = router;
