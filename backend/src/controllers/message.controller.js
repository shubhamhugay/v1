import Message from "../models/Message.model.js";
import User from "../models/User.model.js";

/**
 * SEND MESSAGE
 * Customer or Vendor
 */
export const sendMessage = async (req, res) => {
  try {
    const senderId = req.session.user.id;
    const { receiverId, messageText } = req.body;

    if (!messageText) {
      return res.status(400).json({ message: "Message text is required" });
    }

    const message = await Message.create({
      senderId,
      receiverId,
      messageText,
    });

    return res.status(201).json({
      message: "Message sent successfully",
      data: message,
    });
  } catch (error) {
    console.error("Send message error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET CONVERSATION BETWEEN LOGGED-IN USER & ANOTHER USER
 */
export const getConversation = async (req, res) => {
  try {
    const loggedInUserId = req.session.user.id;
    const { userId } = req.params;

    const messages = await Message.find({
      $or: [
        { senderId: loggedInUserId, receiverId: userId },
        { senderId: userId, receiverId: loggedInUserId },
      ],
    })
      .sort({ createdAt: 1 })
      .lean();

    return res.json(messages);
  } catch (error) {
    console.error("Get conversation error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET CHAT USERS (INBOX)
 * Shows list of users the logged-in user has chatted with
 */
export const getInboxUsers = async (req, res) => {
  try {
    const userId = req.session.user.id;

    const messages = await Message.find({
      $or: [{ senderId: userId }, { receiverId: userId }],
    }).lean();

    const userIds = new Set();

    messages.forEach((msg) => {
      if (msg.senderId.toString() !== userId) {
        userIds.add(msg.senderId.toString());
      }
      if (msg.receiverId.toString() !== userId) {
        userIds.add(msg.receiverId.toString());
      }
    });

    const users = await User.find({
      _id: { $in: Array.from(userIds) },
    }).select("name email role");

    return res.json(users);
  } catch (error) {
    console.error("Get inbox users error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
