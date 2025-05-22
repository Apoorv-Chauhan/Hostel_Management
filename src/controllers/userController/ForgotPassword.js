import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../../models/User.js";
const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ status: 400, msg: `User with email ${email} does not exist.` });
    }

    // Generate password reset token
    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    // Store the token and expiration time in the user document
    user.resetPasswordToken = token;
    user.resetPasswordExpiry = Date.now() + 3600000; // 1 hour from now
    await user.save();

    // Set up transporter for sending email
    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const resetLink = `${process.env.FRONTEND_URL}/reset-password?code=${token}`;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Password Reset Request",
      html: `<!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Password Reset Request</title>
            </head>
            <body style="font-family: Arial, sans-serif; color: #ffffff; line-height: 1.6; background-color: #000000; padding: 20px; margin: 0;">
                <div style="max-width: 600px; margin: 0 auto; background: #1a1a1a; border: 1px solid #333; border-radius: 8px; overflow: hidden;">
                    <!-- Header Section -->
                    <div style="text-align: center; padding: 20px; background: #000000; border-radius: 8px 8px 0 0;">
                        <img src="/api/placeholder/200/80" alt="Tech Jose Logo" style="max-width: 100%; height: auto; display: block; margin: 0 auto;">
                    </div>

                    <!-- Body Section -->
                    <div style="padding: 20px;">
                        <p style="margin: 0 0 15px;">Dear User,</p>
                        <p style="margin: 0 0 15px;">
                            We received a request to reset your password for your <strong>Tech Jose</strong> account. If you made this request, please click the button below to reset your password:
                        </p>
                        <p style="text-align: center;">
                            <a href="${resetLink}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #0073e6; color: #ffffff; padding: 10px 20px; text-decoration: none; border-radius: 4px; font-size: 16px; font-weight: bold;">Reset Password</a>
                        </p>
                        <p style="margin: 0 0 15px;">This password reset link will expire in 60 minutes for security reasons.</p>
                        <p style="margin: 0 0 15px;">If you did not request a password reset, please ignore this email or contact our support team if you have concerns.</p>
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
    console.log(`Password reset email sent to ${user.email}`);
    res.status(200).json({ success: true,message: "Password reset email sent." });
  } catch (error) {
    console.error("Error in forgotPassword:", error);
    if (error.response) {
      res.status(200).json({ success: false,message: "Failed to send reset email." });
    } else {
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
};

const resetPassword = async (req, res) => {
  const token = req.params.token;
  const newPassword = req.body.newPassword;

  if (!token || !newPassword) {
    return res
      .status(400)
      .json({ message: "Token and newPassword are required." });
  }

  try {
    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user by email and reset token
    const user = await User.findOne({
      email: decoded.email,
      resetPasswordToken: token,
    });

    if (!user) {
      return res.status(200).json({ success: false,message: "Invalid or expired token." });
    }

    // Check if the token has already been used
    if (!user.resetPasswordToken || user.resetPasswordExpiry < Date.now()) {
      return res.status(200).json({
        status: 400,
        message:
          "This reset link has already been used or expired. Please request a new one.",
      });
    }

    // Hash the new password with a stronger salt round
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    // Update password and clear the reset token fields
    user.password = hashedPassword;
    user.resetPasswordToken = undefined; // Clear reset token
    user.resetPasswordExpiry = undefined; // Clear reset token expiration
    await user.save(); // Save the updated user document

    // Respond success
    return res.status(200).json({ success: true,message: "Password updated successfully." });
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res.status(200).json({ success: false,message: "Invalid or expired token." });
    }

    // Log the error for debugging
    console.error("Error resetting password:", error);

    return res.status(200).json({success: false,
      message: "An error occurred while resetting the password.",
    });
  }
};

export { forgotPassword, resetPassword };
