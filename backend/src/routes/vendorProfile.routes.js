import express from "express";
import {
  updateVendorProfile,
  addWorkHistory,
} from "../controllers/vendorProfile.controller.js";

import {
  isAuthenticated,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";

const router = express.Router();

// Update vendor profile (about, serviceType)
router.put(
  "/profile",
  isAuthenticated,
  authorizeRoles("VENDOR"),
  updateVendorProfile
);

// Add work history item
router.post(
  "/work-history",
  isAuthenticated,
  authorizeRoles("VENDOR"),
  addWorkHistory
);
export default router;
