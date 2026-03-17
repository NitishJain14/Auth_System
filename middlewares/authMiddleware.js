const jwt = require('jsonwebtoken')

exports.authenticate = async (req, res, next) => {
   try {
     const header = req.headers.authorization;
    const token = header.split(" ")[1]
    console.log(token)

    const decoded = await jwt.verify(token, process.env.ACESSTOKENSECRETKEY)

    if(!decoded){
        return res.status(401).json({message: "Please login to view profile"})
    }

    req.user = decoded
    next()
   } catch (error) {
    res.status(500).json({message: "Something Went Wrong", error: error.message})
   }
}
