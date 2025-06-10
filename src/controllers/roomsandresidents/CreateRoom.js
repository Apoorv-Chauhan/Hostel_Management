import Room from "../../models/room.js";

const createRoom = async (req, res) => {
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
      Floor,
      RoomType,
      RoomNo,
      Capacity,
      Occupied,
      Rate
    } = req.body;

    // Validate all fields
    if (![Floor, RoomType, RoomNo, Capacity, Occupied, Rate].every(field => field !== undefined && field.toString().trim() !== "")) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    //  already exist Room No
    const existingRoom = await Room.findOne({ RoomNo,branchName});
    if (existingRoom) {
      return res.status(400).json({ success: false, message: "Room number already exists." });
    }

    const newRoom = new Room({
      branchName,
      Floor,
      RoomType,
      RoomNo,
      Capacity,
      Occupied,
      Rate
    });
     
    await newRoom.save();
    
    res.status(201).json({ success: true, message: "Room added successfully.", data: newRoom });

  } catch (error) {
    console.error("Error adding room:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export default createRoom;
