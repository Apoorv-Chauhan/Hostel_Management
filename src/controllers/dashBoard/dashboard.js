import { getBirthDayData } from "../remainder/remainder.js";
import { Complaint } from "../../models/Complaint.js";
import getRoomSummary from "../roomController/getRooms.js";
import {getAllItems,calculateKitchenExpenses} from "../expenses/getAllItems.js";
const getDashboard = async (req, res) => {
    try {
        if(req.user.role !== "Admin"){
            return res.status(403).json({ success: false, message: "Authorization required, Admin only." });
        }

        const roomSummary = await getRoomSummary();
        const pendingcount=await Complaint.countDocuments({status:"pending"});
        const birthdayInfo = await getBirthDayData();
        const totalExpenses = await calculateKitchenExpenses();
        

        res.status(200).json({
            success: true,
            data: {
                roomSummary,
                totalExpenses,
                pendingcount,
                birthday: birthdayInfo,
        
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export default getDashboard;
