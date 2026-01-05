import express from "express";
import {
  createJob,
  getCustomerJobs,
  getVendorJobs,
  updateJobStatus,
} from "../controllers/job.controller.js";

import {
  isAuthenticated,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";

const router = express.Router();

// CUSTOMER: create a job
router.post("/", isAuthenticated, authorizeRoles("CUSTOMER"), createJob);

// CUSTOMER: view own jobs
router.get(
  "/customer",
  isAuthenticated,
  authorizeRoles("CUSTOMER"),
  getCustomerJobs
);

// VENDOR: view assigned jobs
router.get("/vendor", isAuthenticated, authorizeRoles("VENDOR"), getVendorJobs);

// VENDOR: update job status
router.put(
  "/:jobId/status",
  isAuthenticated,
  authorizeRoles("VENDOR"),
  updateJobStatus
);

export default router;
