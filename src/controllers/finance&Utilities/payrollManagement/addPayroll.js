import { Payroll } from "../../../models/Payroll.js";

const addPayroll = async (req, res) => {
  try {
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res.status(403).json({
        success: "false",
        message: "only Admin can add payroll",
      });
    }

    const {
      staff_name,
      staff_role,
      date,
      salary,
      advance,
      balance,
      overtime,
      status,
      branchName,
    } = req.body;

    if (
      !staff_name?.trim() ||
      !staff_role?.trim() ||
      !date?.trim() ||
      !salary ||
      !advance ||
      !balance ||
      !overtime ||
      !status?.trim() ||
      !branchName?.trim()
    ) {
      return res
        .status(400)
        .json({ status: false, message: "Please fill all fields" });
    }

    const result = await Payroll.create({
      date,
      staff_name,
      staff_role,
      salary,
      advance,
      balance,
      overtime,
      status: status.toLowerCase(),
      branchName,
    });

    if (!result) {
      return res
        .status(400)
        .json({ success: false, message: "Payroll not added" });
    }

    res.status(200).json({
      success: true,
      message: "Payroll added successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export default addPayroll;
