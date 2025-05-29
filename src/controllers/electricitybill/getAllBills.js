import ElectricityBill from "../../models/ElectricityBill.js";

const getAllElectricityBills = async (req, res) => {
  try {
    const bills = await ElectricityBill.find().sort({ SNo: 1 });

    if (!bills || bills.length === 0) {
      return res.status(404).json({ message: "No electricity bills found." });
    }

    res.status(200).json({
      message: "Electricity bills retrieved successfully.",
      data: bills,
    });
  } catch (error) {
    console.error("Error fetching electricity bills:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export default getAllElectricityBills;
