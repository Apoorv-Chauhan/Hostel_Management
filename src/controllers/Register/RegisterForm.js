import Register from "../../models/Register.js";
import User from "../../models/User.js";
import sendWhatsappMessage from "../../utils/whatsapp.js";
const register = async (req, res) => {
    try {

        if (req.user.role !== "Admin") {
            return res.status(403).json({ success: false, message: "Access Denied: Admins Only" });
        }

        const {
            branchName,
            DateOfJoining,
            RoomNo,
            BillNo,
            Name,
            DateOfBirth,
            MobileNo,
            SameAsWhatsapp,
            Whatsapp,
            Email,
            PermanentAddress,
            AddharNumber,
            FoodType,
            RoomType,
            BedType,
            Parking,
            vechileNo,
        } = req.body;


        const exisitinguser = await Register.findOne({
            branchName,
            $or: [{ MobileNo }, { AddharNumber }],
        });

        if (exisitinguser) {
            const errorfield = exisitinguser.MobileNo == MobileNo ? "PhoneNumber" :
                exisitinguser.AddharNumber == AddharNumber ? "AadharNumber" : "UnknownField";
            return res
                .status(400)
                .json({ success: false, message: `${errorfield} is already registered.` });

        }

        const newuser = new Register({
            branchName,
            DateOfJoining,
            RoomNo,
            BillNo,
            Name,
            DateOfBirth: new Date(DateOfBirth.split('-').reverse().join('-')),
            MobileNo,
            SameAsWhatsapp,
            Whatsapp: SameAsWhatsapp ? MobileNo : Whatsapp,
            Email,
            PermanentAddress,
            AddharNumber,
            FoodType,
            RoomType,
            BedType,
            Parking,
            vechileNo,


        });
        await newuser.save();
        // Send WhatsApp message (don't block registration if it fails)
        sendWhatsappMessage(
            SameAsWhatsapp ? MobileNo : Whatsapp,
            Name,
            RoomNo
        );
        res.status(200).json({ success: true, message: `User Registered Successfully` });

    }
    catch (error) {
        console.error("Error in Registering:", error);
        res.status(500).json({ success: false, error: "Internal Server Error" });
    }
};

export default register;