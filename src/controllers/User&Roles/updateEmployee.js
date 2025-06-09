import bcrypt from "bcryptjs";
import User from "../../models/User.js";

const updateEmployee = async (req, res) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins Only",
      });
    }

    const id = req.params.id.trim();
    const { staffName, role, shift, username, phoneNo, password, branchName } = req.body;

    if (![staffName, role, shift, username, phoneNo, branchName].every(field => typeof field === "string" && field.trim() !== "")) {
      return res.status(400).json({
        success: false,
        message: "All fields except password are required and must not be empty."
      });
    }

    // Normalize branch name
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

    const existingEmployee = await User.findById(id);
    if (!existingEmployee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found.",
      });
    }

    // Check if username is changed and already taken
    if (username !== existingEmployee.username) {
      const usernameTaken = await User.findOne({ username });
      if (usernameTaken) {
        return res.status(400).json({
          success: false,
          message: "Username is already taken."
        });
      }
    }

    // Check if data is unchanged
    const isSameData =
      existingEmployee.staffName === staffName &&
      existingEmployee.role === role &&
      existingEmployee.shift === shift &&
      existingEmployee.username === username &&
      existingEmployee.phoneNo === phoneNo &&
      existingEmployee.branchName === normalizedBranchName &&
      (!password || await bcrypt.compare(password, existingEmployee.password));

    if (isSameData) {
      return res.status(400).json({
        success: false,
        message: "No changes detected. Please modify some data to update.",
      });
    }

    const updateData = {
      staffName,
      role,
      shift,
      username,
      phoneNo,
      branchName: normalizedBranchName,
    };

    if (password && password.trim() !== "") {
      updateData.password = await bcrypt.hash(password, 10);
      console.log("Password updated successfully.");
    }

    const updatedEmployee = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Employee data updated successfully.",
      data: {
        staffName: updatedEmployee.staffName,
        role: updatedEmployee.role,
        shift: updatedEmployee.shift,
        username: updatedEmployee.username,
        phoneNo: updatedEmployee.phoneNo,
        branchName: updatedEmployee.branchName,
      },
    });
  } catch (error) {
    console.error("Update employee error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default updateEmployee;

