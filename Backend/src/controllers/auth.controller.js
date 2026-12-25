const userModel = require("../models/user.model");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  try {
    const { username, email, password, role = "user" } = req.body;

    if (!username?.trim() || !email?.trim() || !password?.trim()) {
      return res.status(400).json({
        msg: "Please fill the inputs",
      });
    }

    if (!["user", "artist"].includes(role)) {
      return res.status(400).json({
        msg: "Invalid role",
      });
    }

    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    const isUserExists = await userModel.findOne({
      $or: [{ username: cleanUsername }, { email: cleanEmail }],
    });

    if (isUserExists) {
      return res.status(409).json({
        msg: "User Already Exists",
      });
    }

    const hashPass = await bcryptjs.hash(password, 10);

    await userModel.create({
      username: cleanUsername,
      email: cleanEmail,
      password: hashPass,
      role,
    });

    return res.status(201).json({
      msg: "User registered",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        msg: "User Already Exists",
      });
    }

    console.error(error);

    return res.status(500).json({
      msg: "Internal Server Error",
    });
  }
}

async function loginUser(req, res) {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        msg: "Please provide correct credentials",
      });
    }
    const user = await userModel
      .findOne({
        $or: [{ username: identifier }, { email: identifier }],
      })
      .select("+password");

    if (!user) {
      return res.status(401).json({
        msg: "Please check your credentials or register for an account.",
      });
    }

    const compPass = await bcryptjs.compare(password, user.password);
    if (!compPass) {
      return res.status(401).json({
        msg: "Invalid Credentials",
      });
    }

    const token = jwt.sign(
      {
        _id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
    });

    res.status(200).json({
      msg: "Login Successful",
      role: user.role,
    });
  } catch (error) {
    console.error("Internal Server Error", error);
    return res.status(500).json({
      msg: "Internal Server Error",
    });
  }
}

async function getMe(req, res) {
  return res.status(200).json({
    user: req.user,
  });
}

module.exports = { registerUser, loginUser, getMe };
