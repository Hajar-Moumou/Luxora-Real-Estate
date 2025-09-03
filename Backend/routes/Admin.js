

const router = require("express").Router();
const bcrypt = require('bcrypt');
let AdminDB = require("../models/Admin.models");


router.route("/").get(async (req, res) => {
  try {
    const admins = await AdminDB.find(); 
    res.json(admins);
  } catch (err) {
    res.status(500).json("An error occurred while fetching admin data");
  }
});

router.route("/login").post(async (req, res) => {
  try {
    const { username, password } = req.body;

    let admin = await AdminDB.findOne({ username });

    if (!admin) return res.status(404).json("Admin not found");

    
    const match = await bcrypt.compare(password, admin.password);
    
    if (!match) return res.status(401).json("Password doesn't match");

    return res.status(200).json("Login Successful");
  } catch (err) {
    return res.status(400).json("An Unexpected Error Occurred");
  }
});


router.route("/create").post(async (req, res) => {
  try {
    const { username, password, email } = req.body;

    
    const existingAdmin = await AdminDB.findOne({ username });
    if (existingAdmin) {
      return res.status(400).json("Admin already exists");
    }

 
    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = new AdminDB({
      username,
      password: hashedPassword,
      email,
    });

    await newAdmin.save();

    res.status(201).json("Admin created successfully");
  } catch (err) {
    res.status(500).json("An error occurred while creating admin");
  }
});

module.exports = router;
