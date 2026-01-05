import bcrypt from "bcrypt";
import User from "../models/User.model.js";
import VendorProfile from "../models/VendorProfile.model.js";

/**
 * REGISTER
 * Role can be CUSTOMER or VENDOR
 */
export const register = async (req, res) => {
  try {
    const { name, email, password, role, serviceType, about } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    // If vendor, create vendor profile
    if (role === "VENDOR") {
      await VendorProfile.create({
        userId: user._id,
        serviceType,
        about,
        workHistory: [],
      });
    }

    return res.status(201).json({
      message: "User registered successfully",
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * LOGIN
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Create session
    req.session.user = {
      id: user._id,
      role: user.role,
    };

    return res.json({
      message: "Login successful",
      role: user.role,
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * LOGOUT
 */
export const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }

    res.clearCookie("renomate.sid");
    return res.json({ message: "Logout successful" });
  });
};
/**
 * GET CURRENT LOGGED-IN USER (SESSION CHECK)
 */
export const getMe = (req, res) => {
  if (!req.session || !req.session.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  return res.json({
    id: req.session.user.id,
    role: req.session.user.role,
  });
};
