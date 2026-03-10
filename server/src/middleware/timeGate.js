const { isSubmissionOpen, getRemainingMs } = require("../config/deploymentClock");

// Blocks new resume submission after 20 minutes from deployment.
const submissionTimeGate = (req, res, next) => {
  if (!isSubmissionOpen()) {
    return res.status(403).json({
      success: false,
      message: "Resume submission time has expired.",
      remainingSeconds: 0,
    });
  }

  req.remainingSeconds = Math.floor(getRemainingMs() / 1000);
  next();
};

module.exports = submissionTimeGate;
