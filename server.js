// server.js
const express = require("express");
const app = express();

app.use(express.json({ limit: "256kb" }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/", (req, res) => {
  res.status(200).send("OK - SIM800L gateway running");
});

// Ingest pin state
app.post("/ingest", (req, res) => {
  // Expect form fields: device, pin, state (0/1), ts (optional)
  const device = String(req.body.device || "unknown");
  const pin = String(req.body.pin || "2");
  const state = String(req.body.state ?? "");
  const ts = String(req.body.ts || "");

  const info = {
    time: new Date().toISOString(),
    device,
    pin,
    state,
    ts,
    ip: req.headers["x-forwarded-for"] || req.socket.remoteAddress,
  };

  console.log("INGEST:", JSON.stringify(info));
  res.status(200).json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on ${PORT}`));
