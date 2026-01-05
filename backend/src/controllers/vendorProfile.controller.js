import VendorProfile from "../models/VendorProfile.model.js";

/**
 * UPDATE VENDOR PROFILE (ABOUT, SERVICE TYPE)
 * VENDOR ONLY
 */
export const updateVendorProfile = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const { about, serviceType } = req.body;

    const profile = await VendorProfile.findOne({ userId });

    if (!profile) {
      return res.status(404).json({ message: "Vendor profile not found" });
    }

    if (about) profile.about = about;
    if (serviceType) profile.serviceType = serviceType;

    await profile.save();

    return res.json({
      message: "Vendor profile updated successfully",
    });
  } catch (error) {
    console.error("Update vendor profile error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * ADD WORK HISTORY ITEM
 * VENDOR ONLY
 */
export const addWorkHistory = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const { title, description, imageUrl } = req.body;

    const profile = await VendorProfile.findOne({ userId });

    if (!profile) {
      return res.status(404).json({ message: "Vendor profile not found" });
    }

    profile.workHistory.push({
      title,
      description,
      imageUrl,
    });

    await profile.save();

    return res.json({
      message: "Work history added successfully",
    });
  } catch (error) {
    console.error("Add work history error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
