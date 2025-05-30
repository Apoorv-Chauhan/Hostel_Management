import Register from "../../models/Register.js";


const getBirthDay=async(req,res)=>{
    try{
            const users=await Register.find();
            const today=new Date();
            const month= today.getMonth();
            const date=today.getDate();

            const birthDay=users.filter(user=>{
                if(user.DateOfBirth){
                    const dob=new Date(user.DateOfBirth);
                    return (dob.getDate()===date) &&(dob.getMonth()===month);
                }return false;
            }).map(user=>({
                Name:user.Name,
                RoomNo:user.RoomNo
            }));
            if(birthDay.length==0){
                return res.status(200).json({success:false,message:"No BirthDay Today"});
            }
           res.status(200).json({success:true,message:" Today BirthDay Students Are:-",data:birthDay});

    }
    catch(error){

        res.status(500).json({success:false,message:"Internal Server Error "});
    }
};

export default getBirthDay;