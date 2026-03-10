// Deployment time is captured once when the backend boots.
const deploymentStartTime = new Date();
const submissionWindowMs = 20 * 60 * 1000;

const isSubmissionOpen = () =>
  Date.now() - deploymentStartTime.getTime() <= submissionWindowMs;

const getRemainingMs = () =>
  Math.max(0, submissionWindowMs - (Date.now() - deploymentStartTime.getTime()));

module.exports = {
  deploymentStartTime,
  submissionWindowMs,
  isSubmissionOpen,
  getRemainingMs,
};
