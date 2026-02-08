const express = require("express");
const restaurantsRouter = require("./routes/restaurants");

const app = express();

app.use(express.json());

// Routes
app.use("/restaurants", restaurantsRouter);

app.get("/", (req, res) => {
  res.json({ status: "OK", message: "Lab 3 Restaurant API running" });
});

module.exports = app;
