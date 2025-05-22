import bcrypt from "bcryptjs";
import User from "../../models/User.js";
import generateToken from "../../utils/generateToken.js";
import { generateUserData } from "../../utils/generateUserData.js";
import jwt from "jsonwebtoken";

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(200).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    // Find the user by email
    const user = await User.findOne({ email });

    // If user not found
    if (!user) {
      return res.status(200).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Check if the user is verified
    if (!user.verified) {
      return res.status(200).json({
        success: false,
        message: "Please verify your email before logging in.",
      });
    }

    // Validate the password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(200).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Generate all needed user data
    const userData = await generateUserData(user);

    // Generate token
    generateToken(res, user.uuid);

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
    .status(200)
    .json({
      success: true,
      user: userData,
      RefreshToken:refreshToken
    });
  } catch (error) {
    console.error("Error in login:", error);
    res.status(500).json({
      success: false,
      message: "An internal server error occurred. Please try again later.",
    });
    next(error);
  }
};

export default login;
