import roomRent from "../../../../models/roomRent.js";

const getalluserRent = async (req, res) => {
  try {
    const { role } = req.user;

    let branchName;
     let users = [];

    if (role === "Warden") {

      branchName=req.user.branchName;
      users = await roomRent.find({ branchName });
      
    } else if (role === "Admin") {
  
      branchName=req.body;
      users = await roomRent.find();
     
    } else {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins and Wardens only",
      });
    }

    if (users.length === 0) {
      return res.status(404).json({
        success: true,
        message: "No user found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User records retrieved successfully",
      data: users,
    });
  } catch (error) {
    console.error("Error fetching user rents:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export default getalluserRent;
