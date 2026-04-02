const express = require("express");
const { addLog, fetchLogs } = require("../controllers/logController");

const router = express.Router();

// router.get("/test", (req, res) => {
//   res.status(200).json({ msg: "Log route is working!" });
// });

router.post("/log", addLog);
router.get("/logs", fetchLogs);

module.exports = router;
