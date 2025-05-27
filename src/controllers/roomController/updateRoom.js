import Room from "../../models/room.js";

const updateRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedRoomData = req.body;

    const updatedRoom = await Room.findByIdAndUpdate(id, updatedRoomData, { new: true });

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
