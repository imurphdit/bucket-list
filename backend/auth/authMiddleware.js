const jwt = require('jsonwebtoken')

const auth = (req, res, next) => {
    const authHeader = req.headers.authorization
    
    //Check for auth header
    if(!authHeader) {
        return res.status(401).json({ message: 'No auth header' })
    }

    try{
        const [bearer, token] = authHeader.split(' ')
        const payload = jwt.verify(token, process.env.JWT_KEY)
        
        req.user = payload

        next();
    }catch(err){
        res.status(500).json({message: 'Error authorizing'})
    }
}

module.exports = {
    auth
}