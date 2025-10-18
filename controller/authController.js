const User = require("../model/user.model");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

exports.loginUser = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "Invallid Credentials" });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid Credentials" });

    const token = generateToken(user._id);

    res.status(200).json(token);
  } catch (error) {
    return res
      .status(500)
      .json({ message: " User not Found", error: error.message });
  }
};

exports.registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      username,
      email,
      password: hashPassword,
    });
    const token = generateToken(newUser._id);
    res
      .status(200)
      .json({ message: "User registered Successfully", token: token });
  } catch (error) {
    res.status(500).json({
      message: "error occurred while registering user",
      error: error.message,
    });
  }
};
