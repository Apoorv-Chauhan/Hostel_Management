import bcrypt from "bcryptjs";
import User from "../../../models/User.js"; 

const createemployee = async (req, res) => {
  try {
    console.log("Create employee request body:", req.body);

    const { staffName, role, shift, username, phoneNo, password } = req.body;

    if (![staffName, role, shift, username, phoneNo, password].every(field => field && field.trim && field.trim() !== "")) {
      return res.status(400).json({ success: false, message: "All fields are required and must not be empty." });
    }

   
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Username is already taken." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);


    const newEmployee = new User({
      staffName,
      role,
      shift,
      username,
      phoneNo,
      password: hashedPassword,
    });

  
    await newEmployee.save();

    res.status(201).json({ success: true, message: "Employee created successfully." });
  } catch (error) {
    console.error("Create employee error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default createemployee;
