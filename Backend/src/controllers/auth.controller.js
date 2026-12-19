const userModel = require("../models/user.model");
const bcryptjs = require("bcryptjs");
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {
  try {
    const { username, email, password, role = "user" } = req.body;

    const isUserExists = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (isUserExists) {
      return res.status(409).json({
        msg: "User Already Exists",
      });
    }

    const hashPass = await bcryptjs.hash(password, 10);

    const user = await userModel.create({
      username,
      password: hashPass,
      email,
      role,
    });

    res.status(201).json({
      msg: "User registered",
    });

  } catch (error) {
    if(error.code === 11000) {
        return res.status(409).json({
            msg: 'User Already Exists'
        })
    }
    console.error(error);
    res.status(500).json({
        msg: 'Internal Server Error'
    })
  }
}

async function loginUser(req, res) {

    try {
    const {username, email, password} = req.body;

    if((!username && !email) || !password) {
        return res.status(400).json({
            msg: 'Please provide correct credentials'
        })
    }
    const user = await userModel.findOne({
        $or: [{username}, {email}]
    }).select('+password');

    if(!user) {
        return res.status(401).json({
            msg: 'Invalid Credentials'
        })
    }

    const compPass = await bcryptjs.compare(password, user.password);
    if(!compPass) {
        return res.status(401).json({
            msg: 'Invalid Credentials'
        })
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET, {
        expiresIn: '7d'
    });

    res.cookie('token', token, {
        httpOnly: true,
        secure: true,
        sameSite: 'none'
    })

    res.status(200).json({
        msg: 'Login Successful',
        role: user.role
    })    
    } catch (error) {
      console.error('Internal Server Error', error);
      return res.status(500).json({
        msg: 'Internal Server Error'
      })  
    }
    

}

module.exports = { registerUser, loginUser };
