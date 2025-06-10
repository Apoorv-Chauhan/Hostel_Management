import roomRent from "../../../../models/roomRent.js";

const createRoomsRent = async (req, res) => {
  try {
    const { role } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({
        success: false,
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
      ResidentName,
      RoomNo,
      Registrationfee,
      RoomDeposit,
      RoomRent,
      EBDeposit,
      Total,
      Advance,
      Balance,
      Status,
      PaymentMethod,
      Mode,
    } = req.body;

    // Validate required fields (you can add more if needed)
    if (
      !ResidentName ||
      !RoomNo ||
      Registrationfee == null ||
      RoomDeposit == null ||
      RoomRent == null ||
      EBDeposit == null ||
      Total == null ||
      Advance == null ||
      Balance == null ||
      !Status ||
      !PaymentMethod
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided.",
      });
    }

    
    const existUser = await roomRent.findOne({
      branchName,
      ResidentName,
      RoomNo,
    });

    if (existUser) {
      return res.status(403).json({
        success: false,
        message: "User already exists for this room and branch.",
      });
    }

    const data = new roomRent({
      branchName,   // assigned from req.user.branchName
      ResidentName,
      RoomNo,
      Registrationfee,
      RoomDeposit,
      RoomRent,
      EBDeposit,
      Total,
      Advance,
      Balance,
      Status,
      PaymentMethod,
      Mode: PaymentMethod === "offline" ? "cash" : Mode,
    });

    await data.save();

    res.status(201).json({
      success: true,
      message: "Room Rent created successfully.",
      data,
    });
  } catch (error) {
    console.error("Error creating room rent:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export default createRoomsRent;
