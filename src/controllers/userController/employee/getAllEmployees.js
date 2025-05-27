import User from "../../../models/User.js";

const getAllEmployees = async (req, res) => {
  try {
    const employees = await User.find({}, "-password"); 

    if (employees.length === 0) {
      return res.status(404).json({ success: false, message: "No employees found." });
    }

    res.status(200).json({ success: true, data: employees });
  } catch (error) {
    console.error("Error fetching employees:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default getAllEmployees;
