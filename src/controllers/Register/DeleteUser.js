import Register from "../../models/Register.js";


const deleteuser = async (req, res) => {
  try {
    const { role } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({ success: false, message: "Access Denied: Admins and Wardens Only" });
    }
    let branchName;

    if(role==="Admin"){
       branchName=req.body;
    }
    else{
      branchName=req.user.branchName;
    }


    const { id } = req.params;

  
    const userToDelete = await Register.findById(id);

    if (!userToDelete) {
      return res.status(404).json({ success: false, message: "User Not Found" });
    }

   
    if (role === "Warden" && userToDelete.branchName !== branchName) {
      return res.status(403).json({ success: false, message: "Access Denied: Cannot delete users from other branches" });
    }

    await Register.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: "User Deleted Successfully" });

  } catch (error) {
    console.error("Error in Deleting User:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export default deleteuser;
