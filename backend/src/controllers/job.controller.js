import Job from "../models/Job.model.js";

/**
 * CREATE JOB
 * CUSTOMER ONLY
 */
export const createJob = async (req, res) => {
  try {
    const customerId = req.session.user.id;
    const { vendorId, title, description, address, preferredDate } = req.body;

    const job = await Job.create({
      customerId,
      vendorId,
      title,
      description,
      address,
      preferredDate,
    });

    return res.status(201).json({
      message: "Job created successfully",
      data: job,
    });
  } catch (error) {
    console.error("Create job error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET JOBS FOR LOGGED-IN CUSTOMER
 */
export const getCustomerJobs = async (req, res) => {
  try {
    const customerId = req.session.user.id;

    const jobs = await Job.find({ customerId }).sort({ createdAt: -1 }).lean();

    return res.json(jobs);
  } catch (error) {
    console.error("Get customer jobs error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET JOBS FOR LOGGED-IN VENDOR
 */
export const getVendorJobs = async (req, res) => {
  try {
    const vendorId = req.session.user.id;

    const jobs = await Job.find({ vendorId }).sort({ createdAt: -1 }).lean();

    return res.json(jobs);
  } catch (error) {
    console.error("Get vendor jobs error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * UPDATE JOB STATUS
 * VENDOR ONLY
 */
export const updateJobStatus = async (req, res) => {
  try {
    const vendorId = req.session.user.id;
    const { jobId } = req.params;
    const { status } = req.body;

    const job = await Job.findOne({ _id: jobId, vendorId });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    job.status = status;
    await job.save();

    return res.json({
      message: "Job status updated successfully",
      data: job,
    });
  } catch (error) {
    console.error("Update job status error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
