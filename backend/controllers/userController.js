import User from "../models/userModels.js";
import bcryptjs from "bcryptjs";
import jwtToken from "../utils/jwtWebToken.js";

// ==========================
// Register User
// ==========================
export const userRegister = async (req, res) => {
  try {
    const { fullname, username, email, password, gender } = req.body;

    // Validation
    if (!fullname || !username || !email || !password || !gender) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // Hash Password
    const hashedPassword = await bcryptjs.hash(password, 10);

    // Generate Profile Picture
    const profilepic =
      gender === "male"
        ? `https://avatarapi.runflare.run/public/boy?username=${username}`
        : `https://avatarapi.runflare.run/public/girl?username=${username}`;

    // Create User
    const user = await User.create({
      fullname,
      username,
      email,
      password: hashedPassword,
      gender,
      profilepic,
    });

    // Generate JWT
    jwtToken(user._id, res);

    return res.status(201).json({
      success: true,
      message: "Registration Successful",
      user: {
        _id: user._id,
        fullname: user.fullname,
        username: user.username,
        email: user.email,
        gender: user.gender,
        profilepic: user.profilepic,
      },
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Login User
// ==========================
export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Email:", email);
    console.log("Password:", password);

    const user = await User.findOne({ email });

    console.log("User Found:", user);

    if (!user) {
      console.log("❌ Email not found");

      return res.status(400).json({
        success: false,
        message: "Email does not exist",
      });
    }

    const isMatch = await bcryptjs.compare(password, user.password);

    console.log("Password Match:", isMatch);

    if (!isMatch) {
      console.log("❌ Wrong Password");

      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    jwtToken(user._id, res);

    console.log("✅ Login Success");

    return res.status(200).json({
      success: true,
      message: "Login Successful",
      user,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Logout User
// ==========================
export const userLogout = async (req, res) => {
  try {
    res.cookie("jwt", "", {
      maxAge: 0,
      httpOnly: true,
      sameSite: "strict",
      secure: false,
    });

    return res.status(200).json({
      success: true,
      message: "Logout Successful",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};