import bcrypt from "bcryptjs";
import User from "../../models/User.js";

const createEmployee = async (req, res) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins Only"
      });
    }

    const { staffName, role, shift, username, phoneNo, password, branchName } = req.body;

    if (![staffName, role, shift, username, phoneNo, password, branchName].every(field => field && field.trim && field.trim() !== "")) {
      return res.status(400).json({ success: false, message: "All fields are required and must not be empty." });
    }

    const branchMapping = {
      "iob mens hostel": "IOB Men's Hostel",
      "rameswaram mens hostel": "Rameswaram Men's Hostel",
      "new mens hostel": "New Men's Hostel",
      "womens hostel": "Womens Hostel",
      "common": "Common"
    };

    const rawBranch = branchName.toLowerCase().trim();
    const normalizedBranchName = branchMapping[rawBranch];

    if (!normalizedBranchName) {
      return res.status(400).json({
        success: false,
        message: "Invalid branch name. Accepted values are: IOB Mens Hostel, Rameswaram Mens Hostel, New Mens Hostel, Womens Hostel, Common"
      });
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
      branchName: normalizedBranchName
    });

    await newEmployee.save();

    res.status(201).json({ success: true, message: "Employee created successfully." });
  } catch (error) {
    console.error("Create employee error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default createEmployee;
