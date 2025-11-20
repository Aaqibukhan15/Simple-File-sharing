
const jwt = require('jsonwebtoken');
const ensureAuthentication = (req, res, next) => {
    const auth = req.headers['authorization'];
    if (!auth) {
        return res.status(403).json({
            message: "unauthorized, Jwt token is require"
        });
    }
    try {
        const decode = jwt.verify(auth, process.env.JWT_SECRET);
        req.user = decode;
        next();
    } catch (error) {
        return res.status(403).json({
            message: "unauthorized, Jwt token is wrong",
            error
        })
    }
}

module.exports = ensureAuthentication;