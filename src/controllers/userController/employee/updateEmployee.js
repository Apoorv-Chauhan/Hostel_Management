import bcrypt from "bcryptjs";
import User from "../../../models/User.js";

const updateEmployee = async (req, res) => {
  try {
    const id = req.params.id.trim();
    const { staffName, role, shift, username, phoneNo, password } = req.body;

    if (![staffName, role, shift, username, phoneNo].every(field => field && field.trim && field.trim() !== "")) {
      return res.status(400).json({
        success: false,
        message: "All fields except password are required and must not be empty."
      });
    }

    const updateData = {
      staffName,
      role,
      shift,
      username,
      phoneNo,
    };

    if (password && password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateData.password = hashedPassword;
    }

    const updatedEmployee = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedEmployee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee data updated successfully.",
      data: {
        staffName: updatedEmployee.staffName,
        role: updatedEmployee.role,
        shift: updatedEmployee.shift,
        username: updatedEmployee.username,
        phoneNo: updatedEmployee.phoneNo
      }
    });
  } catch (error) {
    console.error("Update employee error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default updateEmployee;


