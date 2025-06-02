import bcrypt from "bcryptjs";
import User from "../../models/User.js";

const updateEmployee = async (req, res) => {
  try {
    const id = req.params.id.trim();
    const { staffName, role, shift, username, phoneNo, password, branchName } = req.body;
    if (![staffName, role, shift, username, phoneNo, branchName].every(field => typeof field === "string" && field.trim() !== "")) {
      return res.status(400).json({
        success: false,
        message: "All fields except password are required and must not be empty."
      });
    }

    const existingEmployee = await User.findById(id);

    if (!existingEmployee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found.",
      });
    }

    const isSameData =
      existingEmployee.staffName === staffName &&
      existingEmployee.role === role &&
      existingEmployee.shift === shift &&
      existingEmployee.username === username &&
      existingEmployee.phoneNo === phoneNo &&
      existingEmployee.branchName === branchName &&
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
      branchName,
    };
    

    if (password && password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateData.password = hashedPassword;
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
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default updateEmployee;

