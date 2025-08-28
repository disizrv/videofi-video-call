import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
  acceptFriendRequest,
  getFriendRequests,
  getMyFriends,
  getOutgoingFriendReqs,
  getRecommendedUsers,
  sendFriendRequest,
} from "../controllers/user.controller.js";

const router = express.Router();

// apply auth middleware to all routes
router.use(protectRoute);

router.get("/", getRecommendedUsers);
router.get("/friends", getMyFriends);

router.post("/friend-request/:id", sendFriendRequest);
router.put("/friend-request/:id/accept", acceptFriendRequest);

router.get("/friend-requests", getFriendRequests);

// Update current user's profile
router.put("/me", async (req, res, next) => {
  try {
    const { fullName, email, bio, password } = req.body;
    const user = await import("../models/User.js").then(m => m.default.findById(req.user.id));
    if (!user) return res.status(404).json({ message: "User not found" });
    if (fullName) user.fullName = fullName;
    if (email) user.email = email;
    if (bio !== undefined) user.bio = bio;
    if (password) user.password = password;
    await user.save();
    res.status(200).json({ message: "Profile updated", user: { fullName: user.fullName, email: user.email, bio: user.bio } });
  } catch (err) {
    next(err);
  }
});

router.get("/outgoing-friend-requests", getOutgoingFriendReqs);

export default router;
