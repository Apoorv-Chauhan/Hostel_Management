import { Payroll } from "../../../models/Payroll.js";

const updatePayroll = async (req, res) => {
  try {
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res.status(403).json({
        success: "false",
        message: "only Admin can update payroll",
      });
    }

    const { id } = req.params;
    const updateData = req.body;

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Payroll id" });
    }

    const update = await Payroll.findByIdAndUpdate(id, { $set: updateData }, { new: true });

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
    res.status(500).json({ success: false, error: error.message });
  }
};

export default updatePayroll;
