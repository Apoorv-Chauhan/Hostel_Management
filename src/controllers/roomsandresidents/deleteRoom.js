import Room from "../../models/room.js";

const deleteRoom = async (req, res) => {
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
    const { id } = req.params;
    
    const deletedRoom = await Room.findById(id);

    if (!deletedRoom) {
      return res.status(404).json({ success: false, message: "User Not Found" });
    }

   
    if (role === "Warden" && deletedRoom.branchName !== branchName) {
      return res.status(403).json({ success: false, message: "Access Denied: Cannot delete users from other branches" });
    }

    await Room.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: "Room deleted successfully" });
  } catch (error) {
    console.error("Error deleting room:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export default deleteRoom;
