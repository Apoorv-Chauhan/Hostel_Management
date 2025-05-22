import jwt from "jsonwebtoken";

const generateToken = (res, uuid) => {
  const token = jwt.sign({ uuid }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "1d",
  });

  console.log("generateAccessToken: ", token);

  const isProduction = process.env.NODE_ENV === "production";

  res.cookie("auth_token", token, {
    httpOnly: true,
    secure: true,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000,
  });
};

export default generateToken;
