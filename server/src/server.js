const dotenv = require("dotenv");
dotenv.config();

const app = require("./app");
const connectDB = require("./config/db");
const { deploymentStartTime } = require("./config/deploymentClock");

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Deployment start time: ${deploymentStartTime.toISOString()}`);
  });
});
