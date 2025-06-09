import Room from '../../../models/room.js';
import Register from '../../../models/Register.js';


const getAllRoomDataWithUsers = async (req, res) => {
  if (!req.user || !["Admin", "Warden"].includes(req.user.role)) {
    return res.status(403).json({ success: false, message: "Access Denied: Admins and Wardens Only" });
  }

  try {
    const { role, branchName: userBranch } = req.user;

    // Fetch all rooms (admin sees all, warden will be filtered in loop)
    const rooms = await Room.find();

    const result = [];

    for (const room of rooms) {
      // Skip rooms not in the warden's branch
      if (role === "Warden" && room.branchName !== userBranch) continue;

      // Fetch users for the specific room AND branch
      const usersInRoom = await Register.find({
        RoomNo: room.RoomNo,
        branchName: room.branchName, // 🛡️ fix cross-branch user conflict
      });

      if (usersInRoom.length > 0) {
        result.push({
          branch: room.branchName,
          floor: room.Floor,
          roomNo: room.RoomNo,
          noOfMembers: usersInRoom.length,
          Name: usersInRoom.map(user => ({
            id: user._id,
            name: user.Name,
            foodType: user.FoodType,
          })),
        });
      }
    }

    res.status(200).json({ message: "Room data fetched successfully", data: result });
  } catch (error) {
    console.error("Error fetching room data:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


export default getAllRoomDataWithUsers;
