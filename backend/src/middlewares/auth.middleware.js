/**
 * Check if user is logged in
 */
export const isAuthenticated = (req, res, next) => {
  if (!req.session || !req.session.user) {
    return res.status(401).json({ message: "Unauthorized. Please login." });
  }
  next();
};

/**
 * Role-based authorization
 * Usage: authorizeRoles("VENDOR"), authorizeRoles("CUSTOMER")
 */
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.session?.user?.role;

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ message: "Access denied" });
    }

    next();
  };
};
