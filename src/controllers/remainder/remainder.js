import Register from "../../models/Register.js";
import User from "../../models/User.js";


      

const todayBirthDay = (users) => {  
    const today = new Date();
    const month = today.getMonth();
    const date = today.getDate();

    return users.filter(user => {
        if (user.DateOfBirth) {
            const dob = new Date(user.DateOfBirth);
            return dob.getDate() === date && dob.getMonth() === month;
        }
        return false;
    }).map(user => ({
        Name: user.Name,
        RoomNo: user.RoomNo
    }));
};


const getBirthDayData = async (branchName) => {
    let query = {};
    if (branchName) {
        query.branchName = branchName;
    }
    const users = await Register.find(query);
    const birthDay = todayBirthDay(users);

    if (birthDay.length === 0) {
        return null;
    }
    return birthDay[0];  
};

const getBirthDay = async (req, res) => {
    try {

    const userRole = req.user.role?.toLowerCase();
    const userBranch = req.user.branchName?.trim(); 

    if (userRole !== "admin" && userRole !== "warden") {
      return res.status(403).json({ success: false, message: "Authorization required: Admin or Warden only." });
    }

    let users = [];

    if (userRole === "warden") {
      
      users = await Register.find({ branchName: userBranch });
    } else {
      
      users = await Register.find();
    }
        const birthDay = todayBirthDay(users);  
        
        if (birthDay.length === 0) {
            return res.status(200).json({ success: false, message: "No BirthDay Today" });
        
        }

        res.status(200).json({ success: true, message: "Today BirthDay Students Are:-", data: birthDay });
    
    }
     catch (error) {
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export {  getBirthDay,getBirthDayData };
