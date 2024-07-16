const mySql = require('../config/connection');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  let { name, email, password, address } = req.body;

  if (!name || !email || !password || !address) {
    return res.status(400).json({ code: 400, status: 0, message: "Fields cannot be empty", data: "" });
  }

  const sql = "SELECT * FROM users WHERE email= ?";
  mySql.query(sql, [email], async (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ code: 500, status: 0, message: "Database error", data: err });
    } else {
      if (data.length > 0) {
        return res.status(200).json({ code: 200, status: 1, message: "Email ID already registered" });
      } else {
        let dataHash = await bcrypt.hash(password, 10);
        if (dataHash) {
          const q = 'INSERT INTO users (name, email, password, address) VALUES (?, ?, ?, ?)';
          mySql.query(q, [name, email, dataHash, address], (err, data) => {
            if (err) {
              console.log(err);
              return res.status(500).json({ code: 500, status: 0, message: "Database error", data: err });
            } else {
              return res.status(200).json({ code: 200, status: 1, message: "Register Success" });
            }
          });
        }
      }
    }
  });
};

// Login method
exports.login = async (req, res) => {
  let { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ code: 400, status: 0, message: "Fields cannot be empty", data: "" });
  }

  const sql = "SELECT * FROM users WHERE email = ?";
  mySql.query(sql, [email], (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ code: 500, status: 0, message: "Database error", data: err });
    } else {
      if (data.length > 0) {
        const responseData = JSON.parse(JSON.stringify(data));
        const hash = responseData[0].password;
        bcrypt.compare(password, hash, function (err, result) {
          if (err) {
            console.log(err);
            return res.status(500).json({ code: 500, status: 0, message: "Error comparing passwords", data: err });
          } else {
            if (result) {
              let jwtSKey = 'oJNlerdRhqLHYSJa/F24j3Q6bEnJsPP7ZZFP9b3x5qU=';
              let jwtData = {
                time: Date(),
                userId: responseData[0].id
              };
              const token = jwt.sign(jwtData, jwtSKey, { expiresIn: "7d" });
              return res.status(200).json({
                code: 200,
                status: 1,
                message: "Login Successfully",
                data: responseData,
                token: token
              });
            } else {
              return res.status(401).json({ code: 401, status: 0, message: "Wrong Password", data: "" });
            }
          }
        });
      } else {
        return res.status(404).json({ code: 404, status: 0, message: "Data Not Found", data: "" });
      }
    }
  });
};

// Category method
exports.category = async (req, res) => {
  try {
    console.log(req, "<<==req==");
    res.status(200).send("Category request handled successfully.");
  } catch (error) {
    res.status(500).send("An error occurred while handling the category request.");
  }
};
