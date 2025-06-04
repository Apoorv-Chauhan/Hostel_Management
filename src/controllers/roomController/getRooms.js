import Room from "../../models/room.js";

const getRoomSummary = async (branchName) => {
  try {
    const rooms = await Room.find({ branchName });

    let totalVacant = 0;
    let totalAC = 0;
    let totalNonAC = 0;

    rooms.forEach(room => {
      const vacant = room.Capacity - room.Occupied;
      totalVacant += vacant;

      if (room.RoomType.toLowerCase() === "ac") {
        totalAC += vacant;
      } else if (room.RoomType.toLowerCase() === "non-ac") {
        totalNonAC += vacant;
      }
    });

    return { totalVacant, totalAC, totalNonAC };

  } catch (error) {
    console.error("Error in getRoomSummary:", error);
    throw new Error("Internal Server Error");
  }
};

export default getRoomSummary;
