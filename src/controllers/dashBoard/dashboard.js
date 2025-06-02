import { getBirthDayData } from "../remainder/remainder.js";
import { Complaint } from "../../models/Complaint.js";
import getRoomSummary from "../roomController/getRooms.js";
import {getAllItems,calculateKitchenExpenses} from "../expenses/getAllItems.js";
import Summary from "../../models/summary.js";
const getDashboard = async (req, res) => {
    try {
        if(req.user.role !== "Admin"){
            return res.status(403).json({ success: false, message: "Authorization required, Admin only." });
        }

        const roomSummary = await getRoomSummary();
        const pendingcount=await Complaint.countDocuments({status:"pending"});
        const birthdayInfo = await getBirthDayData();
        const totalExpenses = await calculateKitchenExpenses();
        const summary = await Summary.findOne().select("totalPresent").lean();

         const totalPresent = summary ? summary.totalPresent : 0;

        res.status(200).json({
            success: true,
            data: {
                roomSummary,
                totalExpenses,
                pendingcount,
                birthday: birthdayInfo,
                totalPresent,
        
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export default getDashboard;
