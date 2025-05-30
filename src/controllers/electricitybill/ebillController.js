import ElectricityBill from "../../models/ElectricityBill.js";

const addElectricityBill = async (req, res) => {
  try {
    const {
      RoomNo,
      Month,
      PrevMonth,
      CurrentMonth,
      Amount,
      Sharing,
      Status,
    } = req.body;

    const lastBill = await ElectricityBill.findOne().sort({ SNo: -1 });

    let lastSNo = 0;
    if (lastBill && !isNaN(lastBill.SNo)) {
      lastSNo = Number(lastBill.SNo);
    }

    const SNo = lastSNo + 1;

    const newBill = await ElectricityBill.create({
      SNo,
      RoomNo,
      Month,
      PrevMonth,
      CurrentMonth,
      Amount,
      Sharing,
      Status,
    });

    res.status(201).json({
      message: "Electricity bill added successfully.",
      data: newBill,
    });
  } catch (error) {
    console.error("Error adding electricity bill:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export default addElectricityBill;

