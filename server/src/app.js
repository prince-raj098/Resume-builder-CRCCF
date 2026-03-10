const express = require("express");
const cors = require("cors");
const routes = require("./routes/resumeRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json({ limit: "5mb" }));

app.get("/", (req, res) => {
  res.json({ message: "Dynamic Resume Builder API is running." });
});

app.use("/api", routes);
app.use(errorHandler);

module.exports = app;
