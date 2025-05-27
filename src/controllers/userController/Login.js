import bcrypt from "bcryptjs";

import User from "../../models/User.js";
import generateToken from "../../utils/generateToken.js";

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


    generateToken(res, user._id);

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: { userName: user.username, role: user.role },
    });

  
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};


export default login;

