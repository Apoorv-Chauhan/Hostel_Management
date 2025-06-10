import User from "../../models/User.js";

const getAllEmployees = async (req, res) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins Only",
      });
    }

    const employees = await User.find({}, "-password");

    res.status(200).json({
      success: true,
      employees: employees,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
};

export default getAllEmployees;
