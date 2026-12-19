const jwt = require('jsonwebtoken');

async function authMiddleware(req, res, next) {
    
    const token = req.cookies.token;

    if(!token) {
        return res.status(401).json({
            msg: 'Unauthorized'
        })
    }

    try {
        
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET);

    if(verifyToken.role !== 'artist') {

        return res.status(403).json({
            msg: 'forbidden'
        })
    }
    
    req.user = verifyToken;

    next();

    } catch (error) {
        console.error(error);
        return res.status(401).json({
            msg: 'Authentication failure'
        })
    }

}

module.exports = authMiddleware;