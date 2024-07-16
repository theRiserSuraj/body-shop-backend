const jwt = require("jsonwebtoken");

module.exports = verifyToken;

function verifyToken(req, res, next) {
    // Get authorization token
    const bearerHeader = req.headers["authorization"];
    if (!bearerHeader) {
      res.json({message: 'Please provide a valid "Bearer Token"!'});
    } else {
      const bearerToken = bearerHeader.split(" ")[1];
      let jwtSKey = 'oJNlerdRhqLHYSJa/F24j3Q6bEnJsPP7ZZFP9b3x5qU=';
      jwt.verify(bearerToken, jwtSKey, (err, decoded) => {
        if (err) {
          res.json({
            message: "Unauthorized! Access Token was expired!"
          });
        } else {
          var dateNow = new Date();
          const { exp } = decoded;
          if (exp < dateNow.getTime()) {
            req.auth_params = {
              user_id: decoded.userId
            };
            next();
          } else {
            res.json({
              message: "Unauthorized! Access Token was expired!"
            });
          }
        }
      });
    }
  }