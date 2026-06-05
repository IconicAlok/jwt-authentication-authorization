const bcrypt = require('bcryptjs')
const User = require('../model/user_model')
const jwt = require('jsonwebtoken')

async function login(req, res){
    try {
        const {email, password} = req.body
        const user = await User.findOne({email})
        if(!user){
            res.json({meassage: "User doesn't exist"})
        }
        const isMatch = await bcrypt.compare(password , user.password)
        if(isMatch){
            const token = jwt.sign(
            {id: user._id},
            process.env.SECRET_KEY,
            {expiresIn: '1d'}
            )
            res.json({
                message: "Login success",
                token
            })
        }
        res.json({message: "Invalid credentails"})
    } catch (error) {
        res.json({error: error.message})
    }
}

async function register(req, res) {
    try {
        const {name, phone, email, password} = req.body
        const existingUser = await User.findOne({email})
        if(existingUser){
            res.json({message: 'user already exist'})
        }
        const salt = await bcrypt.genSalt(10)
        const encryptedPassword = await bcrypt.hash(password, salt)
        const user = await User.create({name, email, phone, password: encryptedPassword})
        const token = jwt.sign(
            {id: user._id},
            process.env.SECRET_KEY,
            {expiresIn: '1d'}
        )
        res.json({
            message: 'Registration success',
            token
        })
    } catch (error) {
        res.json({error: error.message})
    }
}

module.exports = {login, register}