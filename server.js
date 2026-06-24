const express = require("express");
const cors = require("cors");

// Routes
const cagesRoute = require("./routes/cages");
const settingsRoute = require("./routes/settings");
const controlRoute = require("./routes/control");
const systemRoute = require("./routes/system");
const historyRoute = require("./routes/history");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root Endpoint
app.get("/", (req, res) => {
  res.send("Smart Reptile Backend Running");
});

// API Routes
app.use("/api/cages", cagesRoute);
app.use("/api/settings", settingsRoute);
app.use("/api/control", controlRoute);
app.use("/api/history", historyRoute);
app.use("/api/system", systemRoute);

// Server
const PORT =
  process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});