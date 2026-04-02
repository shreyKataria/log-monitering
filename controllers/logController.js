const { saveLog, getAllLogs } = require("../services/logService");
const { sendErrorAlert, infoAlert } = require("../services/alertService");

exports.addLog = async (req, res) => {
  try {
    const { type, message, serviceName } = req.body;

    console.log("BODY:", req.body);

    if (!type || !message || !serviceName) {
      return res.status(400).json({
        error: "type, message, and serviceName are required",
      });
    }

    const logEntry = await saveLog({ type, message, serviceName });

    if (type.toLowerCase() === "error") {
      await sendErrorAlert(logEntry);
    }
    if (type.toLowerCase() === "info") {
      await infoAlert(logEntry);
    }

    res.json({ success: true, log: logEntry });
  } catch (err) {
    console.error("addLog error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.fetchLogs = async (req, res) => {
  try {
    const logs = await getAllLogs();
    res.json({ logs });
  } catch (err) {
    console.error("fetchLogs error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
