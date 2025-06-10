import Room from "../../models/room.js";

const updateRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.user;
    const { RoomNo } = req.body;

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
    const duplicateRoom = await Room.findOne({
      _id: { $ne: id }, 
      RoomNo,
      branchName,
    });

    if (duplicateRoom) {
      return res.status(400).json({ success: false, message: "Room number already exists in this branch." });
    }

    const updatedRoom = await Room.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedRoom) {
      return res.status(404).json({ success: false, message: "Room not found" });
    }

    res.status(200).json({ success: true, message: "Room updated successfully", data: updatedRoom });
  } catch (error) {
    console.error("Update room error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export default updateRoom;
