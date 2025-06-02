import { Payroll } from "../../models/Payroll.js";

const addPayroll = async (req, res) => {
  try {
    // check role
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res
        .status(403)
        .json({ success: "false", message: "only Admin can add payroll" });

    }
    // Payroll data
    const {
      staff_name,
      staff_role,
      date,
      salary,
      advance,
      balance,
      overtime,
      status,
      branch,
    } = req.body;

    // validation

    if (
      (!staff_name.trim(),
      !staff_role.trim(),
      !date?.trim(),
      !salary,
      !advance,
      !balance,
      !overtime,
      !status?.trim(),
      !branch?.trim())
    ) {
      return res
        .status(400)
        .json({ status: false, message: "Please fill all fields" });
    }

    // add Payroll

    const result = await Payroll.create({
      date,
      staff_name,
      staff_role,
      salary,
      advance,
      balance,
      overtime,
      status: status.toLowerCase(),
      branch,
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
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const getAllPayrolls = async (req, res) => {
  try {
    // check role
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res
        .status(403)
        .json({ success: "false", message: "only Admin can get payroll data" });

    }

    const result = await Payroll.find({});
    if (!result) {
      return res
        .status(400)
        .json({ success: false, message: "No Payrolls found" });
    }
    return res.status(200).json({
      success: true,
      message: "Payrolls retrieved successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const updatePayroll = async (req, res) => {
  try {
    // check role
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res
        .status(403)
        .json({ success: "false", message: "only Admin can update payroll" });
    }

    const { id } = req.params;

    const updateData = req.body;

    if (!updateData) {
      return res
        .status(404)
        .json({ success: false, message: "no data provided" });
    }

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Payroll id" });
    }

    const update = await Payroll.findByIdAndUpdate(
      id,
      {
        $set: updateData,
      },
      {
        new: true,
      }
    );

    if (!update) {
      return res
        .status(400)
        .json({ success: false, message: "Payroll not found" });
    }

    res.status(200).json({
      success: true,
      message: "Payroll updated successfully",
      data: update,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const deletePayroll = async (req, res) => {
  try {
    // check role
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res
        .status(403)
        .json({ success: "false", message: "only Admin can delete payroll" });

    }

    const { id } = req.params;

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Payroll id" });
    }

    const del = await Payroll.findByIdAndDelete(id);

    if (!del) {
      return res
        .status(400)
        .json({ success: false, message: "Payroll not found" });
    }

    res.status(200).json({
      success: true,
      message: "Payroll deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export { addPayroll, getAllPayrolls, updatePayroll, deletePayroll };
