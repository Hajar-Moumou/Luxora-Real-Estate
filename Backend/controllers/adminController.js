const bcrypt = require('bcrypt');
const Admin = require('../models/adminModel'); 


const createAdmin = async (req, res) => {
  try {
    const { username, password, email } = req.body;

    
    const existingAdmin = await Admin.findOne({ username });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin déjà existant' });
    }

   
    const hashedPassword = await bcrypt.hash(password, 10);

  
    const newAdmin = new Admin({
      username,
      password: hashedPassword,
      email,
    });


    await newAdmin.save();

    res.status(201).json({ message: 'Admin créé avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

module.exports = { createAdmin };
