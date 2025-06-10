import { getBirthDayData } from "../remainder/remainder.js";
import { Complaint } from "../../models/Complaint.js";
import getRoomSummary from "../roomsandresidents/getRooms.js";
import { getAllItems, calculateKitchenExpenses } from "../food&Kitchen/kitchenExpenses/getAllItems.js";
import Summary from "../../models/summary.js";

const getDashboard = async (req, res) => {
  try {
    const { role } = req.user;

    if (role !== "Admin" ) {
      return res.status(403).json({ success: false, message: "Authorization required, Admin or Warden only." });
    }
     let branchName;
    if(role==="Admin"){
       branchName=req.body.branchName;
    }
    else{
      branchName=req.user.branchName;
    }
    
    const roomSummary = await getRoomSummary(branchName);

    const pendingcount = await Complaint.countDocuments({
      status: "pending",
      branch: branchName
    });

    const birthdayInfo = await getBirthDayData(branchName); 
    const totalExpenses = await calculateKitchenExpenses(); 

    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));

    const summary = await Summary.findOne({ branchName, date: startOfDay }).select("totalPresent").lean();
    const totalPresent = summary ? summary.totalPresent : 0;


    res.status(200).json({
      success: true,
      data: {
        roomSummary,
        totalExpenses,
        pendingcount,
        birthday: birthdayInfo,
        totalPresent
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export default getDashboard;
