const jwt = require('jsonwebtoken')

function authMiddleware(req, res, next){
    const authorization =  req.headers.authorization
    const token = authorization.split(' ')[1]
    jwt.verify(token, process.env.SECRET_KEY, (error, data)=>{
        if(error){
            res.json({error: error.message})
        }
        const id = data.id
        req.id = id 
        next()
        //res.json({data})
    })
    //res.json({token})
}

module.exports = authMiddleware 