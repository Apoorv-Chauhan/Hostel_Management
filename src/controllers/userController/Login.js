import bcrypt from "bcryptjs";
import User from "../../models/User.js";
import generateToken from "../../utils/generateToken.js";
import { generateUserData } from "../../utils/generateUserData.js";
import jwt from "jsonwebtoken";

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required.",
      });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid username or password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid username or password." });
    }

    const userData = await generateUserData(user);
    generateToken(res, user._id);

    const refreshToken = jwt.sign({ userId: user._id }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });

      // Store the refresh token in the user document
    user.refreshToken = refreshToken;
    await user.save();

    console.log("Refresh token", refreshToken);
    
    const cookieObj = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Strict',
    }

    res
    .cookie('refreshToken', refreshToken, cookieObj)
    .status(200).json({
      success: true,
      message: "Login successful",
      user:userData,
      RefreshToken:refreshToken
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default login;

