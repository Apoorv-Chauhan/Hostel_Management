import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
  try {
    const token = req.cookies.auth_token;

    if (!token) {
      res.status(401).json({ error: "Not Authorized, No Token" });
      return;
    }

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    req.user = await User.findById(decoded.uuid).select(
      "-password -refreshToken"
    );
    if (!req.user) {
      res.status(401).json({ error: "Not Authorized, User Not Found" });
      return;
    }

    next();
  } catch (error) {
    console.error("Error in protect middleware:", error);
    res.status(401).json({ error: "Not Authorized, Invalid Token" });
  }
};


export default protect;

