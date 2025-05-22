import User from "../../models/User.js";
import jwt from "jsonwebtoken";

const verifyEmail = async (req, res) => {
  let status = "error";
  try {
    const { token } = req.query;
    console.log(token)
    const verify = decodeURIComponent(token);
    if (!token) {
      throw new Error(`Not a valid token`);
    }

    // Verify the token
    const decoded = jwt.verify(verify, process.env.JWT_SECRET);
    const userId = decoded.userId;

    // Check if the user exists and is already verified
    const user = await User.findById(userId);
    if (!user) {
      throw new Error(`No user data found`);
    }

    // Update user as verified
    user.verified = true;
    status = "success";
    await user.save();

    // Redirect to success page
    res.json({
      success: true,
      message: status,
    });
  } catch (error) {
    console.error("Error in email verification:", error);
    res.json({
      success: false,
      message: status,
    });
  }
};

export default verifyEmail;
