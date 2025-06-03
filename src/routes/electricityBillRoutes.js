import express from "express";
import addBill from "../controllers/electricitybill/ebillController.js";
import updateBill from "../controllers/electricitybill/updateBills.js";
import deleteBill from "../controllers/electricitybill/deleteBills.js";
import getAllBills from "../controllers/electricitybill/getAllBills.js";
import protect from "../utils/authMiddleware.js";

const billrouter = express.Router();
billrouter.use(protect);
billrouter.post("/addbill", addBill);
billrouter.get("/allbills", getAllBills);
billrouter.put("/updatebill/:id", updateBill);
billrouter.delete("/deletebill/:id", deleteBill);

export default billrouter;
