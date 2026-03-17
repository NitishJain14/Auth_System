const userModel = require('../models/userModel')
const bcrypt = require('bcrypt')
const generateToken = require('../utils/generateToken')
const jwt = require('jsonwebtoken')


exports.register = async (req, res) => {
    try {
        // get the user details from the body
        const {name, email, password}  = req.body
        
        //debug check
        console.log(name, email, password)

        // check for already registered user by email
        const userRegistered = await userModel.findByEmail(email)

        if(userRegistered){
            return res.status(409).json({message: "User Already Registered, Please Login"})
        }

        // Hashing the password for security
        const hashedPassword = await bcrypt.hash(password, 10)
        console.log(hashedPassword)

        // make the object of the user
        const user = {
            name: name.trim(),
            email: email.trim(),
            password: hashedPassword
        }

        // send the user object in register model function 
        const users = await userModel.register(user)

        // if affectedRows 1 means data saved in db
        if(users.affectedRows === 1){
            return res.status(201).json({message: "User Registered Successfully"})
        }

        // else error
        res.status(500).json({message:"User Not Registered, Please Try Again"})

    } catch (error) {
        res.status(500).json({message:"User Not Registered, Please Try Again", error: error.message})
    }
}

exports.login = async (req, res) => {
    try {
        const {email, password} = req.body

        const user = await userModel.findByEmail(email)

        if(!user){
         return res.status(404).json({message: "User Not Register, Please Register"})
        }

        const match = await bcrypt.compare(password, user.password)

         if(!match){
         return res.status(400).json({message: "Invalid Credentials"})
        }

        //token generation

        const accessToken = await generateToken.generateAcessToken(user)
        const refreshToken = await generateToken.generateRefreshToken(user)

        await userModel.saveRefreshToken(user.id, refreshToken)

        res.json({message: "User Logged in successfully", user_id: user.id, userEmail: user.email, accessToken: accessToken, refreshToken: refreshToken})

    } catch (error) {
        return res.status(500).json({message: "Login Failed"})
    }
}

exports.profile = async (req, res) => {
    try {
        const{ id, email} = req.user
        console.log(id, email)    
        
        const user = await userModel.getUserProfileByIdAndEmail(id, email)

        if(!user){
            return res.status(404).json({message: "Profile Not Found"})
        }

        res.status(200).json({message: "Profile Fetched Successfully", userDetails: user})

    } catch (error) {
        res.status(500).json({message: "Something Went Wrong", error: error.message})
    }
}


exports.refresh = async (req, res) => {
    try {
        const { refreshToken } = req.body;


        if (!refreshToken) {
            return res.status(401).json({
                message: "Refresh Token is required"
            });
        }

        // 1. Find user by refresh token
        const user = await userModel.findByRefreshToken(refreshToken);

        console.log(user)

        if (!user) {
            return res.status(403).json({
                message: "Invalid or Expired Refresh Token. Please login again."
            });
        }

        // 2. Verify refresh token
        let decoded;
        try {
            decoded = jwt.verify(refreshToken, process.env.REFRESHTOKENSECRETKEY);
        } catch (err) {
            console.log(err)
            return res.status(403).json({
                message: "Refresh Token Expired. Please login again."
            });
        }

        console.log(user.id, decoded.id)

        // 3. Check token belongs to user
        if (user.id !== decoded.id) {
            return res.status(403).json({
                message: "Invalid token"
            });
        }

        // 4. Generate NEW access token
        const newAccessToken = generateToken.generateAcessToken(user)


        // 5. Generate NEW refresh token (ROTATION)
        const newRefreshToken = generateToken.generateRefreshToken(user)

        // 6. Replace old refresh token in DB
        await userModel.saveRefreshToken(user.id, newRefreshToken);

        // 7. Send response
        return res.status(200).json({
            accessToken: newAccessToken,
            refreshToken: newRefreshToken
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

exports.logout = async (req, res) => {
    try {
        const { id } = req.user

        const user = await userModel.deleteRefreshToken(id);

        if(user.affectedRows === 1){
            return res.status(200).json({message: "User Logged Out Successfully"})
        }

        res.status(500).json({message: "User Not Logged Out, Please Try Again"})
    } catch (error) {
        res.status(500).json({message: "User Not Logged Out, Please Try Again", error: error.message})
    }
} 




