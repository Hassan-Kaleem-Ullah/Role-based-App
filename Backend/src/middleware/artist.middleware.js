
function artistMiddleware(req, res, next) {

    if(req.user.role !== 'artist') {

        return res.status(403).json({
            msg: 'Forbidden'
        })
    }
    
    next();
    
}

module.exports = artistMiddleware;