import Register from "../../models/Register.js";
import Room from "../../models/room.js";
import sendWhatsappMessage from "../../utils/whatsapp.js";

const register = async (req, res) => {
  try {
    const { role } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({ success: false, message: "Access Denied: Admins and Wardens Only" });
    }
    let branchName;

    if(role==="Admin"){
       branchName=req.body.branchName;
    }
    else{
      branchName=req.user.branchName;
    }

    const {
      DateOfJoining,
      RoomNo,
      BillNo,
      Name,
      DateOfBirth,
      MobileNo,
      SameAsWhatsapp,
      Whatsapp,
      Email,
      PermanentAddress,
      AddharNumber,
      FoodType,
      RoomType,
      BedType,
      Parking,
      vehicleNo, 
    } = req.body;

    const existingUser = await Register.findOne({
      branchName,
      $or: [{ MobileNo }, { AddharNumber }],
    });

    if (existingUser) {
      const errorField = existingUser.MobileNo === MobileNo
        ? "Mobile Number"
        : existingUser.AddharNumber === AddharNumber
          ? "Aadhaar Number"
          : "Unknown Field";
      return res
        .status(400)
        .json({ success: false, message: `${errorField} is already registered.` });
    }

      const room = await Room.findOne({ branchName, RoomNo });
    if (!room) {
      return res.status(404).json({ success: false, message: "Room not found." });
    }
    if (room.Capacity - room.Occupied <= 0) {
      return res.status(400).json({ success: false, message: "No vacant beds available in this room." });
    }
    const newUser = new Register({
      branchName,
      DateOfJoining,
      RoomNo,
      BillNo,
      Name,
      DateOfBirth: new Date(DateOfBirth.split("-").reverse().join("-")),
      MobileNo,
      SameAsWhatsapp,
      Whatsapp: SameAsWhatsapp ? MobileNo : Whatsapp,
      Email,
      PermanentAddress,
      AddharNumber,
      FoodType,
      RoomType,
      BedType,
      Parking,
      vehicleNo,
    });

    await newUser.save();
    room.Occupied += 1;
    await room.save();
    
    try {
      await sendWhatsappMessage(
        SameAsWhatsapp ? MobileNo : Whatsapp,
        Name,
        RoomNo
      );
    } catch (err) {
      console.warn("WhatsApp message failed:", err.message);
    }

    res.status(200).json({ success: true, message: "User Registered Successfully" });

  } catch (error) {
    console.error("Error in Registering:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

export default register;
