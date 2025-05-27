import bcrypt from "bcryptjs";
import User from "../../models/User.js";

const signup = async (req, res) => {
  try {
    console.log("Signup request body:", req.body);

    const { staffName, role, shift, username, phoneNo, password } = req.body;

    if (
      ![staffName, role, shift, username, phoneNo, password].every(
        (field) => field && field.trim && field.trim() !== ""
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required and must not be empty.",
      });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "Username is already taken." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      staffName,
      role,
      shift,
      username,
      phoneNo,
      password: hashedPassword,
    });

    await newUser.save();

    res
      .status(201)
      .json({ success: true, message: "User registered successfully." });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

//initializeCounter();
{
  /* <p style="margin: 0 0 15px;">If the button above doesn't work, copy and paste the link below into your browser:</p>
<p style="word-break: break-word; color: #0073e6;">${verificationLink}</p> */
}

export default signup;
