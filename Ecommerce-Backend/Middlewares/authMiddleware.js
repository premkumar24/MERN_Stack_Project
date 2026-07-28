var jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    if (!req.header) {
        return res.status(401).json({ message: "User not Authorized !" });
    } else {
        try {
            var headers = req.header('Authorization');
            var token = headers.split(" ")[1];
            var decoded = jwt.verify(token,process.env.SECRET_KEY);
            req.user = decoded;
            next();
        } catch (error) {
            return res.status(403).json({ message: "Access Denied , Invalid Token !" });
        }

    }
}

module.exports = authMiddleware