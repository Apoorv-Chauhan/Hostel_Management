import User from "../../models/User.js";
import jwt from 'jsonwebtoken';
import generateToken from "../../utils/generateToken.js";

const refreshAccessToken = async (req, res) => {
    const incomingRefreshToken = req.cookies.refreshToken || req.header("Authorization")?.replace("Bearer ", "");

    if (!incomingRefreshToken) {
        res.status(400).json({ message: 'No refresh token provided' });
    }

    const decoded = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET);

    if (!decoded) {
        return res.status(200).json({ success: false,message: 'Invalid refresh token' });
    }
    const user = await User.findById(decoded.userId)

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    if (incomingRefreshToken !== user?.refreshToken) {
        return res.status(200).json({ success: false,message: 'Invalid refresh token' });
        
    }
    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'Strict',
    }
    generateToken(res, user.uuid);

    const newRefreshToken = jwt.sign({ userId: user._id }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });



    user.refreshToken = newRefreshToken;
    await user.save();

    return res
        .status(200)
        .cookie("refreshToken", newRefreshToken, options)
        .json({
            status: "success",
            message: "Access token refreshed successfully",
            refreshToken: newRefreshToken
        })

}

export { refreshAccessToken }