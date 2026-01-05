import express from "express";
import {
  getAllVendors,
  getVendorProfile,
} from "../controllers/vendor.controller.js";

const router = express.Router();

// Get all vendors (public)
router.get("/", getAllVendors);

// Get single vendor profile (public)
router.get("/:vendorId", getVendorProfile);

export default router;
