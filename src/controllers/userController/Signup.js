import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import Counter from "../../models/Counter.js";
import User from "../../models/User.js";
import { v4 as uuidv4 } from "uuid";


const initializeCounter = async () => {
  try {
    const existingCounter = await Counter.findOne({ name: "userId" });
    if (!existingCounter) {
      await Counter.create({ name: "userId", value: 0 });
      console.log("Counter initialized successfully.");
    }
  } catch (error) {
    console.error("Error initializing counter:", error);
  }
};


const signup = async (req, res) => {
  try {
    const {
      username,
      password,
      email,
      phoneNumber,
    } = req.body;


    if (!username || !password) {
      return res
        .status(400)
        .json({success: false, message: "Username and password are required." });
    }

    const existingUser = await User.findOne({
      $or: [{ email }, { phoneNumber }, { username }],
    });

    if (existingUser) {
      const errorField =
        existingUser.email === email
          ? "Email"
          : existingUser.phoneNumber === phoneNumber
          ? "Phone number"
          : "Username";

      return res
        .status(400)
        .json({success: false, message: `${errorField} is already registered.` });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userIdCounter = await Counter.findOneAndUpdate(
      { name: "userId" },
      { $inc: { value: 1 } },
      { new: true, upsert: true }
    );
    const userUUID = uuidv4();

  

    const newUser = new User({
      username,
      password: hashedPassword,
      email,
      phoneNumber,
      role: "admin",
      userID: userIdCounter.value,
      uuid: userUUID,
      userImage: "https://cdn-icons-png.flaticon.com/512/6522/6522516.png",
      verified: false,
    });

    const savedUser = await newUser.save();
    const mailVerificationToken = jwt.sign(
      { userId: savedUser._id },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const verificationLink = `${process.env.FRONTEND_URL}/verify-email-status?token=${mailVerificationToken}`;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Verify Your Email",
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification</title>
</head>
<body style="font-family: Arial, sans-serif; color: #ffffff; line-height: 1.6; background-color: #000000; padding: 20px; margin: 0;">
    <div style="max-width: 600px; margin: 0 auto; background: #1a1a1a; border: 1px solid #333; border-radius: 8px; overflow: hidden;">
        <!-- Header Section -->
        <div style="text-align: center; padding: 20px; background: #000000; border-radius: 8px 8px 0 0;">
            <img src="https://i.ibb.co/HH5GfJp/techjose.png" alt="Tech Jose Logo" style="max-width: 100%; height: auto; display: block; margin-top: -20px; margin-bottom: -20px;">
        </div>

        <!-- Body Section -->
        <div style="padding: 20px;">
            <p style="margin: 0 0 15px;">Dear User,</p>
            <p style="margin: 0 0 15px;">
                Thank you for joining <strong>Tech Jose</strong>. We're excited to have you on board! To complete your registration, please verify your email address by clicking the button below:
            </p>
            <p style="text-align: center;">
                <a href="${verificationLink}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #0073e6; color: #ffffff; padding: 10px 20px; text-decoration: none; border-radius: 4px; font-size: 16px; font-weight: bold;">Verify Email</a>
            </p>
            <p style="margin: 0 0 15px;">If you did not sign up for an account with us, please disregard this email.</p>
            <p style="margin: 0 0 15px;">Thank you for choosing Tech Jose.</p>
            <p style="font-weight: bold;">The Tech Jose Team</p>
        </div>

        <!-- Footer Section -->
        <div style="background: #1a1a1a; padding: 20px; text-align: center; border-top: 1px solid #333;">
            <p style="font-size: 12px; color: #cccccc; margin: 10px 0 0;">Follow us on:</p>
            <p style="margin: 0;">
                <a href="https://www.facebook.com/profile.php?id=61570351711054&mibextid=ZbWKwL" style="margin-right: 10px;">
                    <img src="https://img.icons8.com/color/48/facebook.png" alt="Facebook" style="vertical-align: middle; width: 24px;">
                </a>
                <a href="https://www.instagram.com/tech_jose__/" style="margin-right: 10px;">
                    <img src="https://img.icons8.com/color/48/instagram-new.png" alt="Instagram" style="vertical-align: middle; width: 24px;">
                </a>
                <a href="https://linkedin.com/company/tech-jose" style="margin-right: 10px;">
                    <img src="https://img.icons8.com/color/48/linkedin.png" alt="LinkedIn" style="vertical-align: middle; width: 24px;">
                </a>
            </p>
            <p style="font-size: 12px; color: #cccccc; margin: 10px 0 0;">© 2024 Tech Jose. All Rights Reserved.</p>
        </div>
    </div>
</body>
</html>
`,
    };
    await transporter.sendMail(mailOptions);

    res.status(201).json({
      success: true,
      message:
        "User registered successfully. Please check your email to verify your account.",
    });
  } catch (error) {
    console.error("Error in signup:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

initializeCounter();
{
  /* <p style="margin: 0 0 15px;">If the button above doesn't work, copy and paste the link below into your browser:</p>
<p style="word-break: break-word; color: #0073e6;">${verificationLink}</p> */
}

export default signup;
