import Room from '../../models/Room.js';
import Register from '../../models/Register.js';

export const getAllRoomDataWithUsers = async (req, res) => {
  try {
    const rooms = await Room.find({});
    const result = [];

    for (const room of rooms) {
      const usersInRoom = await Register.find({ RoomNo: room.RoomNo });

      result.push({
        floor: room.Floor,
        roomNo: room.RoomNo,
        noOfMembers: usersInRoom.length,
        Name: usersInRoom.map(user => ({
          id:user._id,
          name: user.Name,
          foodType: user.FoodType
        }))
      });

    }

    res.status(200).json({message: "Room data fetched successfully",data:result});
  } catch (error) {
    console.error("Error fetching room data:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

