const jwt = require('jsonwebtoken')

exports.generateAcessToken = (user) => {
    try {
        const payload = {
            id: user.id,
            email: user.email
        }

        const accessToken = jwt.sign(payload, process.env.ACESSTOKENSECRETKEY, { expiresIn: "1m" })

        return accessToken
    } catch (error) {
        console.log(error)
    }
}


exports.generateRefreshToken = (user) => {
    try {
        const payload = {
            id: user.id,
        }

        const refreshToken = jwt.sign(payload, process.env.REFRESHTOKENSECRETKEY, { expiresIn: "7d" })

        return refreshToken
    } catch (error) {
        console.log(error)
    }
}

