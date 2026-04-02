// const app = require("./app");
const express = require("express");

const PORT = process.env.PORT || 8000;

const app = express();

app.use(express.json());

app.get("/test", (req, res) => {
  res.status(200).json({ msg: "API is working!" });
});
app.post("/test2", (req, res) => {
  res.status(200).json({ msg: "POST API is working!" });
});

app.use("/", require("./routes/logRoute"));

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on("error", (err) => {
  console.error("Server error:", err);
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} already in use.`);
  }
  // decide whether to exit or not
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught exception:", err);
  // optionally: process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled rejection at:", promise, "reason:", reason);
  // optionally: process.exit(1);
});
