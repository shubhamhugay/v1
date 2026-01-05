import User from "../models/User.model.js";
import VendorProfile from "../models/VendorProfile.model.js";

/**
 * GET ALL VENDORS (PUBLIC)
 * Shows vendor basic info + service type
 */
export const getAllVendors = async (req, res) => {
  try {
    const vendors = await User.find({ role: "VENDOR" })
      .select("name email")
      .lean();

    const vendorProfiles = await VendorProfile.find({
      userId: { $in: vendors.map((v) => v._id) },
    }).lean();

    const vendorMap = {};
    vendorProfiles.forEach((profile) => {
      vendorMap[profile.userId.toString()] = profile;
    });

    const response = vendors.map((vendor) => ({
      id: vendor._id,
      name: vendor.name,
      email: vendor.email,
      serviceType: vendorMap[vendor._id]?.serviceType || "",
      about: vendorMap[vendor._id]?.about || "",
    }));

    return res.json(response);
  } catch (error) {
    console.error("Get vendors error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET SINGLE VENDOR PROFILE (PUBLIC)
 */
export const getVendorProfile = async (req, res) => {
  try {
    const { vendorId } = req.params;

    const vendor = await User.findOne({
      _id: vendorId,
      role: "VENDOR",
    }).select("name email");

    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    const profile = await VendorProfile.findOne({ userId: vendorId });

    return res.json({
      id: vendor._id,
      name: vendor.name,
      email: vendor.email,
      serviceType: profile?.serviceType,
      about: profile?.about,
      workHistory: profile?.workHistory || [],
    });
  } catch (error) {
    console.error("Get vendor profile error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
