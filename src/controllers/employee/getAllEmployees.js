import User from "../../models/User.js";

const getAllEmployees = async (req, res) => {
  try {
    const employees = await User.find({}, "-password");

    res.status(200).json({
      success: true,
      employees: employees, // explicit key
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error.",
    });
  }
};

export default getAllEmployees;
