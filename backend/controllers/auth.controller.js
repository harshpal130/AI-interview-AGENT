import genToken from "../config/token.js"
import User from "../models/user.model.js"


export const googleAuth = async (req, res) => {
  try {
    console.log("GOOGLE AUTH REQUEST BODY:", req.body);

    const { name, email } = req.body;

    if (!name || !email) {
      console.log("Missing name or email");

      return res.status(400).json({
        message: "Name and email are required",
      });
    }

    let user = await User.findOne({ email });

    console.log("USER FOUND:", user);

    if (!user) {
      user = await User.create({
        name,
        email,
      });

      console.log("NEW USER CREATED:", user);
    }

    const token = await genToken(user._id);

    console.log("TOKEN CREATED");

    const isProduction = process.env.NODE_ENV === "production";

    res.cookie("token", token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    console.log("COOKIE SET");

    return res.status(200).json(user);

  } catch (error) {
    console.error("GOOGLE AUTH ERROR:", error);

    return res.status(500).json({
      message: "Google auth error",
      error: error.message,
    });
  }
};

export const logOut = async (req,res) => {
    try {
        await res.clearCookie("token")
        return res.status(200).json({message:"LogOut Successfully"})
    } catch (error) {
         return res.status(500).json({message:`Logout error ${error}`})
    }
    
}