import express from "express";
import addBill from "../controllers/finance&Utilities/payementManagement/electricitybill/ebillController.js";
import updateBill from "../controllers/finance&Utilities/payementManagement/electricitybill/updateBills.js";
import deleteBill from "../controllers/finance&Utilities/payementManagement/electricitybill/deleteBills.js";
import getAllBills from "../controllers/finance&Utilities/payementManagement/electricitybill/getAllBills.js";
import protect from "../utils/authMiddleware.js";

const billrouter = express.Router();
billrouter.use(protect);
billrouter.post("/addbill", addBill);
billrouter.get("/allbills", getAllBills);
billrouter.put("/updatebill/:id", updateBill);
billrouter.delete("/deletebill/:id", deleteBill);

export default billrouter;
