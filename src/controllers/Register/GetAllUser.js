import Register from "../../models/Register.js";

const getalluser = async (req, res) => {
  console.log(req.user);
  try {
    const { role } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({ success: false, message: "Access Denied: Admins and Wardens Only" });
    }
     let branchName;

    let user = [];
    if (role === "Warden") {
      user = await Register.find({ branchName });
      branchName=req.user.branchName;
    } else {
      user = await Register.find();
      branchName=req.body;
    }

    if (user.length === 0) {
      return res.status(404).json({ success: false, message: "No Users Found" });
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    console.error("Error Fetching the Users:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export default getalluser;
