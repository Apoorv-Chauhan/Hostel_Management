import ElectricityBill from "../../../../models/ElectricityBill.js";

const addElectricityBill = async (req, res) => {
  try {
    const { role} = req.user;

    // Allow only Admins and Wardens
    if (!["Admin", "Warden"].includes(role)) {
      return res.status(403).json({
        message: "Access Denied: Admins and Wardens Only",
      });
    }
    let branchName;

    if(role==="Admin"){
       branchName=req.body.branchName;
    }
    else{
      branchName=req.user.branchName;
    }

    const {
      RoomNo,
      Month,
      PrevMonth,
      CurrentMonth,
      Amount,
      Sharing,
      Status,
    } = req.body;

    // Validate required fields (branchName comes from user)
    if (
      !RoomNo || !Month || PrevMonth == null || CurrentMonth == null ||
      Amount == null || Sharing == null
    ) {
      return res.status(400).json({
        message: "Missing required fields.",
      });
    }

    // Generate SNo by finding last entry
    const lastBill = await ElectricityBill.findOne().sort({ SNo: -1 });
    const lastSNo = lastBill?.SNo || 0;
    const SNo = lastSNo + 1;

    // Create new Electricity Bill
    const newBill = await ElectricityBill.create({
      SNo,
      RoomNo,
      Month,
      PrevMonth,
      CurrentMonth,
      Amount,
      Sharing,
      Status,
      branchName, // use from logged-in user
    });

    res.status(201).json({
      message: "Electricity bill added successfully.",
      data: newBill,
    });

  } catch (error) {
    console.error("Error adding electricity bill:", error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export default addElectricityBill;

