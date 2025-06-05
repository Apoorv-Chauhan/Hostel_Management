import Room from '../../../models/room.js';
import Register from '../../../models/Register.js';


const getAllRoomDataWithUsers = async (req, res) => {
  if (req.user.role !== "Admin" && req.user.role !== "Warden") {
    return res.status(403).json({ success: false, message: "Access Denied: Admins and Wardens Only" });
  }

  try {
    const branch = req.user.branchName;

    const rooms = await Room.find();

    const result = [];

    for (const room of rooms) {
      const usersInRoom = await Register.find({
        RoomNo: room.RoomNo,
        branchName: branch
      });

      if (usersInRoom.length > 0) {
        result.push({
          floor: room.Floor,
          roomNo: room.RoomNo,
          noOfMembers: usersInRoom.length,
          Name: usersInRoom.map(user => ({
            id: user._id,
            name: user.Name,
            foodType: user.FoodType,
            branchName: user.branchName
          }))
        });
      }
    }

    res.status(200).json({ message: "Room data fetched successfully", data: result });
  } catch {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export default getAllRoomDataWithUsers;
